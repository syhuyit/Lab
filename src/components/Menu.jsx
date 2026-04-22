import { NavLink } from "react-router-dom";
import { Nav } from "react-bootstrap";

function Menu() {
  return (
    <Nav className="d-flex flex-row" style={{ backgroundColor: "#5E7AC4" }}>
      <NavLink
        to="/home"
        className="p-3"
        style={({ isActive }) => ({
          color: isActive ? "#F8DE22" : "white",
          textDecoration: "none",
          fontSize: 18,
        })}
      >
        Home
      </NavLink>

      <NavLink
        to="/products"
        className="p-3"
        style={({ isActive }) => ({
          color: isActive ? "#F8DE22" : "white",
          textDecoration: "none",
          fontSize: 18,
        })}
      >
        Products
      </NavLink>
    </Nav>
  );
}

export default Menu;
