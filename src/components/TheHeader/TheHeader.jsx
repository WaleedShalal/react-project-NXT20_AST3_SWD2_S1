import { Link, NavLink } from "react-router";
import classes from "./TheHeader.module.css";
import { useTranslation } from "react-i18next";

const navLinkks = [
  { path: "/", name: "Home" },
  { path: "/admin", name: "Admin" },
  { path: "/cart", name: "Cart" },
  { path: "/products", name: "Products" },
  { path: "/login", name: "Login" },
  { path: "/register", name: "Register" },
];
function TheHeader() {
  const {
    i18n: { t, dir, changeLanguage, language, languages, ...rest },
  } = useTranslation();

  const isRtl = dir() === "rtl";

  return (
    // classes['testClass']
    <header className={classes.testClass}>
      <ul>
        {languages.map((lang) => (
          <li key={lang}>
            <button onClick={() => changeLanguage(lang)}>{lang}</button>
          </li>
        ))}
      </ul>
      <nav>
        <ul className="nav-list">
          {navLinkks.map(({ path, name }) => (
            <li key={path}>
              <NavLink to={path} className={classes.navLink}>
                {t(name)}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export default TheHeader;
