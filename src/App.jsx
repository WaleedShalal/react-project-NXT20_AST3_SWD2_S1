import { useEffect, useState } from "react";

import TheHeader from "./components/TheHeader/TheHeader";
import TheFooter from "./components/TheFooter/TheFooter";

import "./App.css";

const headerNavLinks = [
  { path: "/", name: "Home" },
  { path: "/login", name: "Login" },
  { path: "/register", name: "Register" },
  { path: "/about", name: "About" },
  { path: "/contact-us", name: "Contact us" },
];

// Lifecycle for component
// 1- Mount === finish creation in DOM
// 2- Update
// 3- UnMount === finish remove from DOM

function App() {
  const [counter, setCounter] = useState(0);
  const [showHeader, setShowHeader] = useState(true);

  const handleClick = (type, value = 0) => {
    if (type === "increase") {
      // setCounter(counter + value);
      // console.log({ counter });
      // setCounter(counter + value);
      // console.log({ counter });
      // setCounter(counter + value);
      // console.log({ counter });
      setCounter((prev) => prev + value);
      console.log({ counter });
      setCounter((prev) => prev + value);
      console.log({ counter });
      setCounter((prev) => prev + value);
      console.log({ counter });
    } else if (type === "decrease") {
      setCounter(counter - value);
    } else {
      setCounter(0);
    }
  };
  // 0- The code in it will run in every change
  // console.log("Before App Component useEffect Num: 0");
  // useEffect(() => {
  //   console.log("From App Component useEffect Num: 0");
  // });
  // console.log("After App Component useEffect Num: 0");

  // 1- The code in it will run once
  console.log("Before App Component useEffect Num: 1");
  useEffect(() => {
    console.log("From App Component useEffect Num: 1");
  }, []);
  console.log("After App Component useEffect Num: 1");

  // 2- The code in it will run at leaset once and every change in dependancies array.
  console.log("Before App Component useEffect Num: 2");
  useEffect(() => {
    console.log("From App Component useEffect Num: 2");
  }, [counter]);
  console.log("After App Component useEffect Num: 2");

  return (
    <div>
      {/* Don't do this at home  */}
      {/* {showHeader ? (
        <TheHeader headerNavLinks={headerNavLinks} />
      ) : (
        <div>The Header Component Has been removed</div>
      )} */}

      {showHeader && <TheHeader headerNavLinks={headerNavLinks} />}
      {!showHeader && <div>The Header Component Has been removed</div>}
      <button onClick={() => setShowHeader((prev) => !prev)}>
        Toggle Header Component
      </button>
      <h1>Hello React</h1>
      <h2>
        <span>Counter: </span>
        <span>{counter}</span>
      </h2>
      <div>
        <button onClick={() => handleClick("increase", 5)}>increase</button>
        <button onClick={() => handleClick("decrease", 5)}>decrease</button>
        <button onClick={() => handleClick("reset")}>reset</button>
      </div>
      <TheFooter />
    </div>
  );
}

export default App;
