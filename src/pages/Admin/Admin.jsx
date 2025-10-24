import Parent from "@/components/Parent/Parent";
import UserContext from "@/contexts/Auth/UserContext";
import { useContext } from "react";

function Admin() {
  const { isLoggedIn } = useContext(UserContext);
  console.log("🚀 ~ Admin ~ isLoggedIn:", isLoggedIn);

  console.log("Admin");
  return (
    <div>
      <h1>Admin</h1>
      <Parent />
    </div>
  );
}

export default Admin;
