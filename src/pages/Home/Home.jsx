import { useContext } from "react";
import ButtonOne from "@/components/ButtonOne/ButtonOne";
import ButtonTwo from "@/components/ButtonTwo/ButtonTwo";
import UserContext from "@/contexts/Auth/UserContext";
import UserProvider from "@/contexts/Auth/UserProvider";

function Home() {
  const sharedData = useContext(UserContext);
  console.log("🚀 ~ Home ~ sharedData:", sharedData);
  return (
    <div>
      <h1>Home Page</h1>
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
