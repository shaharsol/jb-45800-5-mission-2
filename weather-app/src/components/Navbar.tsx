import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav style={{ padding: "10px", background: "#333" }}>
      <Link to="/" style={{ color: "white", marginRight: "10px" }}>
        בית
      </Link>
      <Link to="/history" style={{ color: "white", marginRight: "10px" }}>
        היסטוריה
      </Link>
      <Link to="/about" style={{ color: "white" }}>
        אודות
      </Link>
    </nav>
  );
};

export default Navbar;