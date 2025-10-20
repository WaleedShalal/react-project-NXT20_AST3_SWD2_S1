import { useContext } from "react";
import { useDispatch, useSelector } from "react-redux";
import ButtonOne from "@/components/ButtonOne/ButtonOne";
import ButtonTwo from "@/components/ButtonTwo/ButtonTwo";
import UserContext from "@/contexts/Auth/UserContext";
import UserProvider from "@/contexts/Auth/UserProvider";
import {
  decrement,
  decrementByAmount,
  increment,
  incrementByAmount,
  reset,
} from "@/store/features/counterSlice/counterSlice";

function Home() {
  const counterState = useSelector(({ counter }) => counter);
  const dispatch = useDispatch();
  const sharedData = useContext(UserContext);

  return (
    <div>
      <h1>Home Page</h1>
      <h2>Counter : {counterState.value}</h2>
      <div className="d-flex gap-3">
        <button onClick={() => dispatch(increment())}>+</button>
        <button onClick={() => dispatch(incrementByAmount(5))}>+5</button>
        <button onClick={() => dispatch(decrement())}>-</button>
        <button onClick={() => dispatch(decrementByAmount(5))}>-5</button>
        <button onClick={() => dispatch(reset())}>0</button>
      </div>
      <div>
        <ButtonOne value={10} myElement={<div>myElement</div>}>
          <p>Hello My Child One</p>
        </ButtonOne>
        <ButtonTwo value={20} />
      </div>
    </div>
  );
}

export default Home;
