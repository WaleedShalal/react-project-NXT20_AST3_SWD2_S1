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
import TheModal from "@/components/TheModal/TheModal";
import { createPortal } from "react-dom";
import { useQuery } from "@tanstack/react-query";
import apis from "@/services/apis";

const apiFn = async () => await apis.getAllProductsApi();

function Home() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["getProducts"],
    queryFn: () => apiFn(),
  });
  console.log("🚀 ~ Home ~ allResponse:", { data, isLoading, isError });
  const counterState = useSelector(({ counter }) => counter);
  const dispatch = useDispatch();
  const sharedData = useContext(UserContext);

  const mySection = (
    <section>
      <h2>This section will use React Portals</h2>
      <p>
        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Impedit vero,
        architecto repudiandae laborum sapiente laboriosam magnam obcaecati
        maxime quod blanditiis harum similique fuga, quae sint assumenda veniam
        rem eos maiores?
      </p>
    </section>
  );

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
        <TheModal />
        <ButtonOne value={10} myElement={<div>myElement</div>}>
          <p>Hello My Child One</p>
        </ButtonOne>
        <ButtonTwo value={20} />
      </div>
      {createPortal(mySection, document.getElementById("sub-root"))}
    </div>
  );
}

export default Home;
