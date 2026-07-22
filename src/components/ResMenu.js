import {menuData} from "../MenuData";
import { useParams } from "react-router-dom";
import { useLocation} from "react-router-dom";
import { useState,useContext} from "react"; 
import MenuCards from "./MenuCards";
import UserContext from "../utils/userContextLogged";
import Shimmer from "./Shimmer";

const Rest=()=>
{
  const info=useContext(UserContext);
  console.log(info)
  const location=useLocation();
  const {resID}=useParams();
  const searchFood=location.state?.searchFood||"";
  const Dishes=menuData[resID].dishes;
  let sortedDishes=[
    ...Dishes.filter((dish)=>
    {
      return dish.name.toLowerCase().includes(searchFood.toLowerCase())
    }),

    ...Dishes.filter((dish)=>
    {
      return  !dish.name.toLowerCase().includes(searchFood.toLowerCase());
    })
  ]

  const restaurants=menuData[resID];
  const [load,setload]=useState(false);
  const [sortType,setsortType]=useState("");
   const [menuFilter,setmenuFilter]=useState(false);
   const [veg,setveg]=useState(false);
  setTimeout(()=>
  {
    setload(true);
  },1500);

  if(load==false)
  {
    return(
      <Shimmer/>
    )
  }


 if (sortType === "top") {
  sortedDishes = [...sortedDishes].sort((a,b) => b.rating - a.rating);
} else if (sortType === "lowtoHigh") {
  sortedDishes = [...sortedDishes].sort((a,b) => parseFloat(a.price.replace("₹","")) - parseFloat(b.price.replace("₹","")));
}
else if(sortType==="highToLow")  {
  sortedDishes=[...sortedDishes].sort((a,b)=>parseFloat(b.price.replace("₹",""))-parseFloat(a.price.replace("₹","")))
}
  
  const top=(()=>
  {
    setsortType("top");
    setmenuFilter(false);
  })


  const lowToHigh=(()=>
  {
    setsortType("lowtoHigh");
    setmenuFilter(false);
  })

  const highToLow=(()=>
  {
    setsortType("highToLow");
    setmenuFilter(false);
  })
  const update=()=>
  {
    setmenuFilter(!menuFilter);
    setsortType("");
  }

  const updateveg=(event)=>
  {
    setveg(event.target.checked);
  }
  return(
    <div className="menu">
      <div className="menu-header">
        <h1>{restaurants.restaurantName}</h1>
        <div className="menu-header-right">
               <input className="border-amber-300 rounded-2xl p-4 mr-10 bg-black text-amber-200" placeholder="UserName" value={info.user||""} onChange={(event)=>info.setusername(event.target.value)}></input>
          <div className="menu-dropdown">
            {menuFilter===true?
              <div id="drop">
                <button onClick={top}>⭐ Top Rated</button>
                <button onClick={lowToHigh}>💰 Low to High</button>
                <button onClick={highToLow}>💰 High to Low</button>
              </div>:""}
          </div>
          <div className="filter-veg">
       
          <button className="menu-filter" onClick={update}>FILTER</button>
          <label className="veg-toggle">
             Veg only
             <input type="checkbox" id="vegToggle" checked={veg} onChange={updateveg}/>
               <span className="track">
    <span className="knob"></span>
    </span>
          </label>
          </div>
        </div>
      </div>
      <ul className="flexi">
        {sortedDishes.filter((dish)=>
        !veg||dish.isVeg).map((dish)=>
        {
          return(
            <MenuCards key={dish.id}
            id={dish.id}
               image={dish.image}
          name={dish.name}
          description={dish.description}
          price={dish.price}
          rating={dish.rating}
          isVeg={dish.isVeg}
          VegMode={veg}
          />

          )
        }
      )}
      </ul>
    </div>
  )
}

export default Rest;