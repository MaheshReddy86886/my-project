import { useEffect, useState } from "react";

export default function useFetch(url) {

  const [data, setData] = useState(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  useEffect(() => {

    if (!url) {
      setLoading(false);
      return;
    }

    const controller =
      new AbortController();

    const fetchData = async () => {

      try {

        setLoading(true);

        setError("");

        const response =
          await fetch(
            url,
            {
              signal: controller.signal,
            }
          );

        if (!response.ok) {
          throw new Error(
            "Unable to load food data."
          );
        }

        const result =
          await response.json();

        setData(result);

      } catch (err) {

        if (err.name !== "AbortError") {

          setError(
            err.message ||
            "Something went wrong."
          );

        }

      } finally {

        setLoading(false);

      }

    };

    fetchData();

    return () => {
      controller.abort();
    };

  }, [url]);

  return {
    data,
    loading,
    error,
  };
}