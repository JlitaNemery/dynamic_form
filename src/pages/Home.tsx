import { CircularProgress, Stack } from '@mui/material';

import { useGetSchema } from '@/api/useGetSchema';
import Error from '@/components/Error';
import Form from '@/components/form/Form';

const Home = () => {
  const { schema, loading, error, refetch } = useGetSchema();
  const displayError = error || (!loading && !schema);
  return (
    <Stack
      direction="column"
      spacing={2}
      alignItems="center"
      justifyContent="center"
      height="100vh"
    >
      {loading && <CircularProgress />}
      {displayError && <Error refetch={refetch} />}
      {schema && <Form schema={schema} />}
    </Stack>
  );
};

export default Home;
