import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="navbar">
      <div>Weather System</div>

      <div className="nav-links">
        <Link to="/">בית</Link>
        <Link to="/history">היסטוריה</Link>
        <Link to="/favorites">מועדפים</Link>
        <Link to="/about">אודות</Link>
      </div>
    </div>
  );
};

export default Navbar;