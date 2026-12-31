import { promisify } from 'node:util';
import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Req,
  Res,
  UseGuards,
} from '@nestjs/common';
import type { Request, Response } from 'express';
import { SESSION_COOKIE } from './admin-session';
import { AdminGuard } from './admin.guard';
import { AdminAuthService } from './admin-auth.service';
import { AdminResponse } from './dto/admin-response.dto';
import { LoginDto } from './dto/login.dto';

@Controller('admin/auth')
export class AdminAuthController {
  constructor(private readonly adminAuthService: AdminAuthService) {}

  @Post('login')
  @HttpCode(HttpStatus.OK)
  async login(
    @Body() dto: LoginDto,
    @Req() req: Request,
  ): Promise<AdminResponse> {
    const admin = await this.adminAuthService.verifyCredentials(dto);
    // new session id on login, against session fixation
    await promisify(req.session.regenerate.bind(req.session))();
    // regenerate replaced req.session
    req.session.adminId = admin.id;
    await promisify(req.session.save.bind(req.session))();
    return { id: admin.id, username: admin.username };
  }

  @Post('logout')
  @HttpCode(HttpStatus.NO_CONTENT)
  async logout(
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ): Promise<void> {
    await promisify(req.session.destroy.bind(req.session))();
    res.clearCookie(SESSION_COOKIE);
  }

  @Get('me')
  @UseGuards(AdminGuard)
  async me(@Req() req: Request): Promise<AdminResponse> {
    // the guard has checked that adminId is set
    const admin = await this.adminAuthService.findAdminById(
      req.session.adminId!,
    );
    return { id: admin.id, username: admin.username };
  }
}
