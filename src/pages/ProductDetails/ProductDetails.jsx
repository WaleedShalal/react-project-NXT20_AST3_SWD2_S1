import { useLoaderData } from "react-router";

import Card from "react-bootstrap/Card";
import useFetch from "./../../hooks/useFetch";
import useWindowSize from "../../hooks/useWindowSize";

const URL = "https://fakestoreapi.com/products/";

export default function ProductDetails() {
  const loaderData = useLoaderData();
  console.log("🚀 ~ ProductDetails ~ loaderData:", loaderData);
  const { width, height } = useWindowSize();
  console.log(`🚀 ~ ProductDetails ~ {width,height}:`, { width, height });
  const { getProductDetails, isLoading, isError, data } = useFetch(URL);

  // useEffect(() => {
  //   getProductDetails();
  // }, []);

  return (
    <div>
      <button onClick={getProductDetails}>get product data</button>
      {isLoading && <div>Loading ...</div>}
      {!isLoading && isError && <div>Faild to get data</div>}
      {!isLoading && !isError && (
        <>
          <h1>ProductDetails</h1>
          <Card style={{ width: "18rem" }}>
            <Card.Img variant="top" src={data.image} />
            <Card.Body>
              <Card.Title>{data.title}</Card.Title>
              <Card.Text>{data.description}</Card.Text>
              <Card.Text>{data.price}</Card.Text>
            </Card.Body>
          </Card>
        </>
      )}
    </div>
  );
}
