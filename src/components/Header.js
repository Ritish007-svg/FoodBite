import Moto from "url:../images/LUGU.png";
import { useState, useEffect, useContext } from "react";
import UseOnline from "../utils/useronline";
import { Link } from "react-router-dom";
import UserContext from "../utils/userContextLogged";
import { useSelector } from "react-redux";

import { motion } from "framer-motion";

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
    <motion.div className="header"
    initial={{
    x: -350,
    opacity: 0,
  }}
    whileInView={{
    x: 0,
    opacity: 1,
  }}
  
    viewport={{
    once: false,
    amount: 0.3,
  }}
  transition={{
    duration: 2,
       ease: "anticipate"
  }}>
      {/* logo */}
      <motion.div id="logo"
       initial={{
    scale: 0,
    rotate: -360,
    opacity: 0,
  }}
  animate={{
    scale: 1,
    rotate: 0,
    opacity: 1,
  }}
  transition={{
    duration: 0.7,
    delay: 1.2,
    type: "spring",
    stiffness: 200,
  }}>
        <img src={Moto} alt="LOGO" />
      </motion.div>
      <motion.div id="name"
       initial={{
    y: -100,
    opacity: 0,
  }}
  animate={{
    y: 0,
    opacity: 1,
  }}
  transition={{
    duration: 1.2,
    delay: 1.5,
  }}>
        <h1>FOOD-BITE</h1>
      </motion.div>
      <motion.div className="nav-items"
       initial={{ opacity: 0, x: 200 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{
    duration: 1.2,
    delay: 1.8,
  }}>
        <li className="onlinestatus">
          {online === true ? <div className="online">ONLINE</div> : <div className="offline">OFFLINE</div>}
        </li>
        <li><Link to="/">HOME</Link></li>
        <li><Link to="/about">ABOUT</Link></li>
        {/* <li><Link to="/grocery">GROCERY</Link></li> */}

        <button className="login" onClick={update}>{log}</button>
        <img src="https://i.pinimg.com/1200x/f2/12/4e/f2124e83e9fd8ddeb31ac7cdb59f544c.jpg" alt="cart-icon" />
        <li><Link to="/cart">CART({cartItems.length} Items)</Link></li>
      </motion.div>
    </motion.div>
  )
}
export default Header;
