import React, { useCallback, useState } from "react";
import ChildOne from "../ChildOne/ChildOne";
import ChildTwo from "../ChildTwo/ChildTwo";

const test = { name: "Waleed" };

function Parent() {
  const [counter, setCounter] = useState(0);
  const [counterTwo, setCounterTwo] = useState(0);

  const myData = { name: "Waleed" };

  // TODO:// What is diff between useCallback & useMemo
  const myDataProp = useCallback(() => {
    return myData;
  }, [counterTwo]);

  console.log("Test Re-Render From Parent");

  return (
    <div className="text-center">
      <h1>Parent</h1>
      <h2>Counter: {counter}</h2>
      <h2>Counter Two: {counterTwo}</h2>
      <button onClick={() => setCounter((prev) => prev + 1)}>+</button>
      <button onClick={() => setCounterTwo((prev) => prev + 1)}>+2</button>
      <ChildOne userName={myDataProp} />
      <ChildTwo />
    </div>
  );
}

export default Parent;
