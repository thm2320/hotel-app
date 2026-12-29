import { Heading, Link, Text } from '@chakra-ui/react';
import { Link as RouterLink } from 'react-router';

export default function NotFoundPage() {
  return (
    <>
      <Heading>Page not found</Heading>
      <Text>
        <Link asChild>
          <RouterLink to="/">Back to search</RouterLink>
        </Link>
      </Text>
    </>
  );
}
