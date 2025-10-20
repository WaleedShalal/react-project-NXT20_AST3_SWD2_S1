import { fetchAllProducts } from "@/store/features/productsSlice/productSlice";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, Outlet } from "react-router";

function Products() {
  const { data, isLoading, isError } = useSelector(({ products }) => products);
  console.log(`🚀 ~ Products ~ { data, isLoading, isError }:`, {
    data,
    isLoading,
    isError,
  });
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchAllProducts());
  }, []);
  return (
    <div>
      <h1>Products</h1>
      {[...Array(10).keys()].map((num) => (
        <Link key={num} to={`${num + 1}`} className="px-5">
          {num + 1}
        </Link>
      ))}
      {/* <Outlet /> */}
    </div>
  );
}

export default Products;
