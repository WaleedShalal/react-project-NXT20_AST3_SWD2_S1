import UserContext from "@/contexts/Auth/UserContext";
import { useContext } from "react";

function Admin() {
  const { isLoggedIn } = useContext(UserContext);
  console.log("🚀 ~ Admin ~ isLoggedIn:", isLoggedIn);

  console.log("Admin");
  return <div>Admin</div>;
}

export default Admin;
