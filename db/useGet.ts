import { useState, useEffect } from 'react';

const useGet = (fetchFns:any) => {
  const [data, setData] = useState(null); // can be object, array, whatever
  const [isLoading, setIsLoading] = useState(false);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      let result;

      if (Array.isArray(fetchFns)) {
        // If array of functions, run them in parallel
        const promises = fetchFns.map((fn) => fn());
        result = await Promise.all(promises);
      } else {
        // Just one function
        result = await fetchFns();
      }

      setData(result);
    } catch (e) {
      console.error('useGet error:', e);
      throw new Error('Error fetching data');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const refetch = () => fetchData();

  return { data, isLoading, refetch };
};

export default useGet;
