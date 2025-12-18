import { NavLink } from "react-router-dom";
import "./Active.css";

const Navbar = () => {
  return (
    <nav>
      <NavLink
        to="/"
        className={({ isActive }) => (isActive ? "active" : "")}
      >
        Home
      </NavLink>

      <NavLink
        to="/about"
        className={({ isActive }) => (isActive ? "active" : "")}
      >
        About
      </NavLink>

      <NavLink
        to="/protected"
        className={({ isActive }) => (isActive ? "active" : "")}
      >
        Protected
      </NavLink>
    </nav>
  );
};

export default Navbar;
