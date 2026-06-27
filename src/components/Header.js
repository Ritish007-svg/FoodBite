import Moto from "url:../images/LUGU.png";
import {useState,useEffect} from "react";
import { Link } from "react-router-dom";

const Header=()=>
{
  
  const [log,setlog]=useState("LOGIN");
const update=()=>
{
  log==="LOGIN"?setlog("LOGOUT"):setlog("LOGIN");
}
return(
  <div className="header">
    {/* logo */}
    <div id="logo">
  <img src={Moto} alt="LOGO" />
    </div>
    <div id="name">
      <h1>FOOD-BITE</h1>
    </div>
    <div className="nav-items">
      <li><Link to="/">HOME</Link></li>
      <li><Link to="/about">ABOUT</Link></li>
     
      <button className="login" onClick={update}>{log}</button>
      <img src="https://i.pinimg.com/1200x/f2/12/4e/f2124e83e9fd8ddeb31ac7cdb59f544c.jpg" alt="cart-icon" />
      <li><Link to="/cart">CART</Link></li>
    </div>
  </div>
)
}
export default Header;
