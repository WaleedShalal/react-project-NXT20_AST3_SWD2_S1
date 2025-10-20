import UserContext from "@/contexts/Auth/UserContext";
import { useContext, useState } from "react";
import { useNavigate } from "react-router";

const initialValues = {
  userName: "",
  userEmail: "",
  userAge: "",
};

function Login() {
  const { setIsLoggedIn } = useContext(UserContext);

  const navigate = useNavigate();
  const [userData, setUserData] = useState(initialValues);

  const handleSubmit = (e) => {
    e.preventDefault();
    // send data to backend
    console.log("🚀 ~ Login ~ userData:", userData);
    // reset data
    setUserData(initialValues);
    setIsLoggedIn(true);
    navigate("/admin", { replace: true });
  };
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setUserData((prev) => ({ ...prev, [name]: value }));
  };
  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="user-name">User Name</label>
        <input
          type="text"
          id="user-name"
          name="userName"
          onChange={handleInputChange}
          value={userData.userName}
        />
      </div>
      <div>
        <label htmlFor="user-email">User Email</label>
        <input
          type="email"
          id="user-email"
          name="userEmail"
          onChange={handleInputChange}
          value={userData.userEmail}
        />
      </div>
      <div>
        <label htmlFor="user-age">User Age</label>
        <input
          type="number"
          id="user-age"
          name="userAge"
          onChange={handleInputChange}
          value={userData.userAge}
        />
      </div>
      <button>Submit</button>
    </form>
  );
}

export default Login;
