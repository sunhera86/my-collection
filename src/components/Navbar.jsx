import { NavLink } from "react-router-dom";

export default function Navbar() {
  // NavLink gives us isActive, so the current page looks different
  const linkClass = ({ isActive }) => (isActive ? "nav-link active" : "nav-link");

  return (
    <nav className="navbar">
      <span className="brand">My Collection</span>
      <div className="nav-links">
        <NavLink to="/" end className={linkClass}>Home</NavLink>
        <NavLink to="/items" className={linkClass}>Players</NavLink>
        <NavLink to="/about" className={linkClass}>About</NavLink>
      </div>
    </nav>
  );
}
