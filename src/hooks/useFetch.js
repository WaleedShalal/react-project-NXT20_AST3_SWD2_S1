import { useState } from "react";
import { useParams } from "react-router";

export default function useFetch(url) {
  const { id } = useParams();

  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const [data, setData] = useState({});

  const getProductDetails = async () => {
    if (isNaN(id)) {
      setIsLoading(false);
      setIsError(true);
      return;
    }
    try {
      const response = await fetch(`${url}${id}`);
      const data = await response.json();
      console.log("🚀 ~ getProductDetails ~ data:", data);
      setData(data);
    } catch (error) {
      console.error(error);
      setIsError(true);
    } finally {
      console.log("Finally !");
      setIsLoading(false);
    }
  };
  return { getProductDetails, isLoading, isError, data };
}
