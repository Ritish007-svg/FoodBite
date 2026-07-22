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
//Higher order components

export const PromotedLabel=(Cards)=>
{
  return(props)=>{
    return(
      <>
      <div>
        <label className="promo absolute text-amber-300 bg-purple-700 m-5 rounded-2xl p-3 font-bold border-amber-500 border-2">Promoted</label>
        <Cards {...props}/>
      </div>
      </>
    )
  }
}
export default Cards;
