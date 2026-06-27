import {Link} from "react-router-dom";
const Cards=(props)=>
{
  return(
    <div className="cards">
 <img src={props.image} alt=""/>
      <h1>{props.name}</h1>
      <h2>{props.cuisine}</h2>
      <Link to={`restaurants/${props.id}`} state={{searchFood:props.searchClick}}>
      <button><h2>ORDER</h2></button>
      </Link>
      <h2>Delivery Time:{props.deliveryTime}</h2>
      <h2>RATINGS:{props.rating}</h2>
    </div>

  )
}
export default Cards;