import UserContext from "@/contexts/Auth/UserContext";
import { useContext } from "react";

function Cart() {
  const sharedData = useContext(UserContext);
  console.log("🚀 ~ Cart ~ sharedData:", sharedData);
  return <div>Cart</div>;
}

export default Cart;
