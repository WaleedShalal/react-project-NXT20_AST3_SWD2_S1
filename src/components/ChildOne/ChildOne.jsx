import { memo } from "react";

function ChildOne(props) {
  console.log("Test Re-Render From Child One", props);
  return <div>ChildOne</div>;
}

export default memo(ChildOne);

// export default memo(ChildOne, (prevProps, nextProps) => {
//   // console.log("🚀 ~Re-Render prevProps,nextProps:", prevProps, nextProps);
//   return prevProps.userName.name === nextProps.userName.name;
// });
