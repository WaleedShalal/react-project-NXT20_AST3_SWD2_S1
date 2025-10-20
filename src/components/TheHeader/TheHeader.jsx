import { Link, NavLink } from "react-router";
import classes from "./TheHeader.module.css";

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
    // classes['testClass']
    <header className={classes.testClass}>
      <nav>
        <ul className="nav-list">
          {navLinkks.map(({ path, name }) => (
            <li key={path}>
              <NavLink to={path} className={classes.navLink}>
                {name}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export default TheHeader;
