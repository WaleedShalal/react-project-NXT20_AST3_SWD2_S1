import { Link, Outlet } from "react-router";

function Products() {
  return (
    <div>
      <h1>Product Details</h1>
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
