import { Link, NavLink } from "react-router";
import "./TheHeader.css";
const navLinkks = [
  { path: "/", name: "Home" },
  { path: "/admin", name: "Admin" },
  { path: "/cart", name: "Cart" },
  { path: "/products", name: "Products" },
  { path: "/login", name: "Login" },
  { path: "/register", name: "Register" },
];
function TheHeader() {
  return (
    <header>
      <nav>
        <ul>
          {navLinkks.map(({ path, name }) => (
            <li key={path}>
              <NavLink to={path}>{name}</NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export default TheHeader;
