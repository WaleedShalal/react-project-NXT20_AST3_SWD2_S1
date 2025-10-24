import apis from "@/services/apis";
import { useState } from "react";
import { useParams } from "react-router";

export default function useFetch() {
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
      const data = await apis.getProductApi(id);
      if (!data) throw Error("❌❌❌❌❌❌");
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
