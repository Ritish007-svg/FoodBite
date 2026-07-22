import Veg from "url:../images/veg.jpg";
import NonVeg from "url:../images/nonveg.png"
import "../style.css";
import {useDispatch} from "react-redux";
import { addItems } from "../utils/cartSlice";
const MenuCards=(props)=>
{
  const dispatchAction=useDispatch();
   const handleAddItem=(foodcard)=>
    {
      //Dispatching an action
      dispatchAction(addItems(foodcard));
    }
  return(
   
   
    <div className={`menuitems ${props.VegMode?"vegmode":""}`}>
      <div className="img-wrapper">
        <img className="menu-img" src={props.image} alt="img"/>
      </div>
      <div className="details">
        <img className="icon" src={props.isVeg?Veg:NonVeg} alt={props.isVeg ? "Veg" : "Non-Veg"}/>
        <h1 className="head-menu">{props.name}</h1>
        <h2 className="para-menu">{props.description}</h2>
        

          <div className="price-row">
          <h3 className="price">Price: {props.price}</h3>
          <button className="menu-btn" onClick={()=>handleAddItem(props)}>ADD TO CART</button>
        </div>
  
        <h3>Ratings:-{props.rating}</h3>
      </div>
    </div>
    
  )
}

export default MenuCards;