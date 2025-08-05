import React, { useContext, useState } from "react";
import "./Navbar.css";
import { assets } from "../../assets/assets";
import { Link, useNavigate } from "react-router-dom";
import { StoreContext } from "../../context/StoreContext";

const Navbar = ({ setShowLogin }) => {
  const navigate = useNavigate();
  const [menu, setMenu] = useState("home");
  const { cartItems, token, setToken, setLoggedUserData, loggedUserData } =
    useContext(StoreContext);

  const logoutHandler = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userData");
    setToken("");
    setLoggedUserData(null);
    navigate("/");
  };
  console.log(token);
  return (
    <div className="navbar">
      <Link to="/">
        {/* <img src={assets.logo} alt="" className="logo" /> */}
        <h1 style={{color:"tomato"}}>Godalias.</h1>
      </Link>
      <ul className="navbar-menu">
        <Link
          to="/"
          onClick={() => setMenu("home")}
          className={menu === "home" ? "active" : ""}
        >
          Home
        </Link>
        <a
          href="#category"
          onClick={() => setMenu("menu")}
          className={menu === "menu" ? "active" : ""}
        >
          Menu
        </a>
        <a
          href="#app-download"
          onClick={() => setMenu("mobile")}
          className={menu === "mobile" ? "active" : ""}
        >
          Mobile-App
        </a>
        <a
          href="#footer"
          onClick={() => setMenu("contact")}
          className={menu === "contact" ? "active" : ""}
        >
          Contact-Us
        </a>
      </ul>
      <div className="navbar-right">
        <img src={assets.search_icon} alt="" className="search-icon" />
        <div className="cart-section">
          <Link to="/cart">
            <img src={assets.basket_icon} alt="" className="cart-icon" />
          </Link>
          <div className="dot">
            <p>
              {Object.values(cartItems).reduce(
                (sum, quantity) => sum + quantity,
                0
              )}
            </p>
          </div>
        </div>
        {!token && !loggedUserData ? (
          <button onClick={() => setShowLogin(true)}>Sign In</button>
        ) : (
          <div className="user-profile">
            <div className="profile-name">
              <p>{loggedUserData?.name}</p>
              <img src={assets.profile_icon} alt="" />
            </div>
            <div className="user-setting">
              <div className="user-email">
                <p>{loggedUserData?.email}</p>
              </div>
              <hr />
              <div onClick={() => navigate("/cart")} className="user-info">
                <img src={assets.basket_icon} alt="" />
                <p>My Cart</p>
              </div>
              <hr />
              <div className="user-info">
                <img src={assets.bag_icon} alt="" />
                <p onClick={()=>navigate("/myorders")}>Orders</p>
              </div>
              <hr />
              <div onClick={logoutHandler} className="user-info">
                <img src={assets.logout_icon} alt="" />
                <p>Logout</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
