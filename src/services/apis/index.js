import { loginApi } from "./auth/auth";
import { getAllCartsApi } from "./cart/cart";
import {
  addProductApi,
  getAllProductsApi,
  getProductApi,
} from "./products/products";
import { getAllUsersApi } from "./users/users";

const apis = {
  getAllProductsApi,
  addProductApi,
  getProductApi,
  getAllUsersApi,
  getAllCartsApi,
  loginApi,
};

export default apis;
