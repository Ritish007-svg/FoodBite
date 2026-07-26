import {Link} from "react-router-dom";
import { motion } from "framer-motion";
const Cards=(props)=>
{
  return(
    <motion.div className="cards"
    initial={{
    opacity: 0,
    y: 100,
    scale: 0.6,
  }}
  whileInView={{
    opacity: 1,
    y: 0,
    scale: 1,
  }}
  viewport={{
    once: false,
    amount: 0.2,
  }}
  transition={{
    duration: 0.5,
    type: "spring",
    stiffness: 100,
  }}
  whileHover={{
  y: -8,
  transition: {
    type: "spring",
    stiffness: 500,
  },
  }}>
 <img src={props.image} alt=""/>
      <h1>{props.name}</h1>
      <h2>{props.cuisine}</h2>
      <Link to={`restaurants/${props.id}`} state={{searchFood:props.searchClick}}>
      <button><h2>ORDER</h2></button>
      </Link>
      <h2>Delivery Time:{props.deliveryTime}</h2>
      <h2>RATINGS:{props.rating}</h2>
    </motion.div>

  )
}
//Higher order components

export const PromotedLabel=(Cards)=>
{
  return(props)=>{
    return(
      <>
      <div
       >
        <motion.label className="promo absolute text-amber-300 bg-purple-700 m-5 rounded-2xl p-3 font-bold border-amber-500 border-2"
        initial={{
    opacity: 0,
    x: -100,
    scale: 0.6,
  }}
  whileInView={{
    opacity: 1,
    x: 0,
    scale: 1,
  }}
  
  transition={{
    duration:1,
    delay:1.5
  }}
  viewport={{
    once: false,
    amount: 0.2,
  }}
   
  >Promoted</motion.label>
        <Cards {...props}/>
      </div>
      </>
    )
  }
}
export default Cards;
