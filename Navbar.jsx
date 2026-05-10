import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ padding: "20px", background: "#222" }}>
      <Link to="/" style={linkStyle}>Home</Link>
      <Link to="/create" style={linkStyle}>Create Item</Link>
      <Link to="/items" style={linkStyle}>View Items</Link>
    </nav>
  );
}

const linkStyle = {
  color: "white",
  marginRight: "20px",
  textDecoration: "none"
};

export default Navbar;