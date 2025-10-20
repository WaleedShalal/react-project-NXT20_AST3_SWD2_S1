import UserContext from "@/contexts/Auth/UserContext";
import { useContext } from "react";
import { useSelector } from "react-redux";

function Cart() {
  useSelector((state) => console.log(state));
  const counterState = useSelector(({ counter }) => counter);
  const productsState = useSelector(({ products }) => products);
  console.log("🚀 ~ Cart ~ productsState:", productsState);
  const sharedData = useContext(UserContext);
  console.log("🚀 ~ Cart ~ sharedData:", sharedData);

  return (
    <div>
      <h1>Cart</h1>
      <h2>Counter: {counterState.value}</h2>
    </div>
  );
}

export default Cart;
