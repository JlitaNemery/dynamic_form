import { Button, Typography, Stack } from '@mui/material';

interface ErrorProps {
  refetch: () => void;
}

const Error = ({ refetch }: ErrorProps) => {
  return (
    <Stack
      direction="column"
      spacing={2}
      alignItems="center"
      justifyContent="center"
      height="100vh"
    >
      <Typography variant="h1">Error</Typography>
      <Typography variant="body1">An error occurred while fetching the form schema</Typography>
      <Button onClick={refetch}>Try again</Button>
    </Stack>
  );
};

export default Error;
