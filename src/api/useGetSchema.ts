import { useState, useEffect } from 'react';

import axios from 'axios';

import type { SchemaData } from '@/api/types';
import { API_URL } from '@/common/consts';

interface UseGetSchemaReturn {
  schema: SchemaData | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export const useGetSchema = (): UseGetSchemaReturn => {
  const [schema, setSchema] = useState<SchemaData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSchema = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await axios.get(API_URL);
      setSchema(response.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred while fetching schema');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSchema();
  }, []);

  return { schema, loading, error, refetch: fetchSchema };
};
