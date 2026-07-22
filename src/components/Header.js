import Moto from "url:../images/LUGU.png";
import { useState, useEffect, useContext } from "react";
import UseOnline from "../utils/useronline";
import { Link } from "react-router-dom";
import UserContext from "../utils/userContextLogged";
import { useSelector } from "react-redux";

const Header = () => {
  const data = useContext(UserContext);
  console.log(data);
  const [log, setlog] = useState("LOGIN");
  const update = () => {
    log === "LOGIN" ? setlog("Welkom " + data.user) : setlog("LOGIN");
  }
  const online = UseOnline();

  //Subscribing to the store using selector
  const cartItems = useSelector((store) => store.cart.items);
  console.log(cartItems);
  return (
    <div className="header">
      {/* logo */}
      <div id="logo">
        <img src={Moto} alt="LOGO" />
      </div>
      <div id="name">
        <h1>FOOD-BITE</h1>
      </div>
      <div className="nav-items">
        <li className="onlinestatus">
          {online === true ? <div className="online">ONLINE</div> : <div className="offline">OFFLINE</div>}
        </li>
        <li><Link to="/">HOME</Link></li>
        <li><Link to="/about">ABOUT</Link></li>
        <li><Link to="/grocery">GROCERY</Link></li>

        <button className="login" onClick={update}>{log}</button>
        <img src="https://i.pinimg.com/1200x/f2/12/4e/f2124e83e9fd8ddeb31ac7cdb59f544c.jpg" alt="cart-icon" />
        <li><Link to="/cart">CART({cartItems.length} Items)</Link></li>
      </div>
    </div>
  )
}
export default Header;
