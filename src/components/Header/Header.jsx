import { Link } from "react-router-dom";
import { NavLink } from "react-router-dom";
const Header = () => {
    const navLink = <>
    <NavLink to="/">Home</NavLink>
    <NavLink to="/About">About</NavLink>
    <NavLink to="/Contact">Contact Us</NavLink>
    </>
    return (
    return <div className="navbar bg-base-100"></div>;
};

export default Header;