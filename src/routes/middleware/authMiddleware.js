import { redirect } from "react-router";

const authMiddleware = async (params, next) => {
  console.log("🚀 ~ authMiddleware ~ params:", params);
  console.log("Route Middleware !!!");
  // use cookie to find out if user authunticated or not
  const isLoggedIn = true;
  if (!isLoggedIn) {
    throw redirect("/login");
  }
};

export default authMiddleware;
