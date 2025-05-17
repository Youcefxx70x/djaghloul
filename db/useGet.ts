import { useState, useEffect } from 'react';

const useGet = (fetchFns:any) => {
  const [data, setData] = useState(null); // can be object, array, whatever
  const [isLoading, setIsLoading] = useState(false);

  const fetchData = async (flag:boolean) => {
    setIsLoading(flag);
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
    
      throw new Error('Error fetching data');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData(true);
  }, []);

  const refetch = (def=true) => fetchData(def);

  return { data, isLoading, refetch };
};

export default useGet;
