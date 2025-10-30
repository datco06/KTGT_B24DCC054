import { Link, NavLink, useNavigate } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const dieuHuong = useNavigate();

  return (
    <header className="navbar">
      <div className="navbar__content">
        <Link to="/" className="navbar__logo">
          Blog<span>Manage</span>
        </Link>
        <nav className="navbar__menu">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `navbar__link ${isActive ? "navbar__link--active" : ""}`
            }
          >
            Trang chủ
          </NavLink>
          <NavLink
            to="/create"
            className={({ isActive }) =>
              `navbar__link ${isActive ? "navbar__link--active" : ""}`
            }
          >
            Viết bài
          </NavLink>
        </nav>
        <button
          className="navbar__cta"
          type="button"
          onClick={() => dieuHuong("/create")}
        >
          + Viết bài mới
        </button>
      </div>
    </header>
  );
};

export default Navbar;
