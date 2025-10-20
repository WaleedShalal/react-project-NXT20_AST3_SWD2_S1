import React, { useState } from "react";

function ButtonOne(props) {
  console.log("🚀 ~ ButtonOne ~ props:", props);
  const [oneValue, setOneValue] = useState(1);

  return (
    <div>
      <h1>ButtonOne</h1>
      {props.children && props.children}
    </div>
  );
}

export default ButtonOne;
