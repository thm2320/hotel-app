import { useState, type SubmitEvent } from 'react';
import {
  Alert,
  Button,
  Card,
  chakra,
  Field,
  Input,
  Stack,
} from '@chakra-ui/react';
import { login } from '../api/admin.ts';
import { ApiError } from '../api/request.ts';

type AdminLoginFormProps = {
  onLoggedIn: () => void;
};

export default function AdminLoginForm({ onLoggedIn }: AdminLoginFormProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [otherErrors, setOtherErrors] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: SubmitEvent) {
    event.preventDefault();

    const errors: Record<string, string> = {};
    if (!username.trim()) {
      errors.username = 'Enter your username';
    }
    if (!password) {
      errors.password = 'Enter your password';
    }
    setFieldErrors(errors);
    setOtherErrors([]);
    if (Object.keys(errors).length > 0) {
      return;
    }

    setSubmitting(true);
    try {
      await login({ username: username.trim(), password });
      onLoggedIn();
    } catch (err) {
      setSubmitting(false);
      if (err instanceof ApiError) {
        setOtherErrors(err.messages);
      } else {
        setOtherErrors(['Something went wrong, please try again']);
      }
    }
  }

  return (
    <Card.Root>
      <chakra.form noValidate onSubmit={handleSubmit}>
        <Card.Header>
          <Card.Title>Admin login</Card.Title>
        </Card.Header>
        <Card.Body>
          <Stack gap="4">
            {otherErrors.length > 0 && (
              <Alert.Root status="error">
                <Alert.Indicator />
                <Alert.Content>
                  {otherErrors.map((message) => (
                    <Alert.Title key={message}>{message}</Alert.Title>
                  ))}
                </Alert.Content>
              </Alert.Root>
            )}
            <Field.Root invalid={!!fieldErrors.username}>
              <Field.Label>Username</Field.Label>
              <Input
                autoComplete="username"
                autoCapitalize="none"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
              />
              <Field.ErrorText>{fieldErrors.username}</Field.ErrorText>
            </Field.Root>
            <Field.Root invalid={!!fieldErrors.password}>
              <Field.Label>Password</Field.Label>
              <Input
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
              <Field.ErrorText>{fieldErrors.password}</Field.ErrorText>
            </Field.Root>
          </Stack>
        </Card.Body>
        <Card.Footer>
          <Button type="submit" loading={submitting}>
            Log in
          </Button>
        </Card.Footer>
      </chakra.form>
    </Card.Root>
  );
}
