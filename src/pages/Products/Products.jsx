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
      {!isLoading &&
        !isError &&
        data.map(({ id, category }) => (
          <Link key={id} to={`${id}`} className="d-flex">
            <span className="pe-3">{id}</span>
            <span>{category}</span>
          </Link>
        ))}
      {/* <Outlet /> */}
    </div>
  );
}

export default Products;
