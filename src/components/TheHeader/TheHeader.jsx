import { useEffect } from "react";

function TheHeader({ headerNavLinks }) {
  // console.log("Before TheHeader Component useEffect Num: 0");
  // useEffect(() => {
  //   console.log("From TheHeader Component useEffect Num: 0");
  // });
  // console.log("After TheHeader Component useEffect Num: 0");

  // console.log("Before TheHeader Component useEffect Num: 1");
  // useEffect(() => {
  //   console.log("From TheHeader Component useEffect Num: 1");
  // }, []);
  // console.log("After TheHeader Component useEffect Num: 1");

  // 3- The code in cleanup function will run in UnMount
  console.log("Before TheHeader Component useEffect Num: 3");
  useEffect(() => {
    console.log("From TheHeader Component useEffect Num: 3-1");
    return () => console.log("From TheHeader Component useEffect Num: 3");
  }, []);
  console.log("After TheHeader Component useEffect Num: 3");
  return (
    <header>
      <nav>
        <ul>
          {headerNavLinks.map(({ path, name }) => (
            <li key={path}>
              <a href={path}>{name}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export default TheHeader;
