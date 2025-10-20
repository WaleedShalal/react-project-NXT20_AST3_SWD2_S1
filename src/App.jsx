import { Provider } from "react-redux";
import { RouterProvider } from "react-router";

import store from "./store/store";
import router from "./routes/routes";
import UserProvider from "./contexts/Auth/UserProvider";

function App() {
  return (
    <Provider store={store}>
      <UserProvider>
        <RouterProvider router={router} />;
      </UserProvider>
    </Provider>
  );
}

export default App;
