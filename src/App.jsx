import { RouterProvider } from "react-router";
import router from "./routes/routes";
import UserProvider from "./contexts/Auth/UserProvider";

function App() {
  return (
    <UserProvider>
      <RouterProvider router={router} />;
    </UserProvider>
  );
}

export default App;
