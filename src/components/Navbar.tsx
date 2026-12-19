import { Link, NavLink } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar" aria-label="Main navigation">
      <div className="navInner">
        <Link className="siteName" to="/" aria-label="Ayokunle Akinsiku home">
          <span className="brandMark">A</span>
          <span>Ayokunle Akinsiku</span>
        </Link>
        <div className="navLinks">
          <NavLink to="/" end>
            About
          </NavLink>
          <NavLink to="/Projects">Projects</NavLink>
          <a className="navContact" href="mailto:ayokunleakinsiku00@gmail.com">
            Get in touch <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
