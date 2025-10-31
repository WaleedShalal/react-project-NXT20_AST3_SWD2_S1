import { Provider } from "react-redux";
import { RouterProvider } from "react-router";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

import queryClient from "./services/queryClient";

import store from "./store/store";
import router from "./routes/routes";
import UserProvider from "./contexts/Auth/UserProvider";
import { QueryClientProvider } from "@tanstack/react-query";

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Provider store={store}>
        <UserProvider>
          <RouterProvider router={router} />;
        </UserProvider>
      </Provider>
      <ReactQueryDevtools initialIsOpen={true} position="top" />
    </QueryClientProvider>
  );
}

export default App;
