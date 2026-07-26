import { useEffect, useState } from "react";
import UseOnline from "../utils/useronline";
import { restaurants } from "../data";
import {menuData} from "../MenuData";

// import Cup from "../images/Cup.jpg";
// import firstMessi from "../images/firstMessi.jpg";
// import worldCupLogo from "../images/worldCupLogo.png";

import Moto from "url:../images/LUGU.png";
import SharkCat from "url:../images/sharkCat.jpg";
import Cup from "url:../images/Cup.jpg";
import firstMessi from "url:../images/firstMessi.jpg";
import worldCupLogo from "url:../images/worldCupLogo.png";
import FIFA from "url:../images/FIFA.png";
import search from "url:../images/search.png";
import Spain2026 from "url:../images/spain-2026.jpg";
import Spain2010 from "url:../images/2010Spain.jpg";
import { motion } from "framer-motion";
import Shimmer from "./Shimmer";

import { Link } from "react-router-dom";
import Cards,{PromotedLabel} from "./Cards";
const Body=()=>
{
  
  const[searchText,setSearchText]=useState("");

  const [searchClick,setsearchClick]=useState("");
  const Promoted=PromotedLabel(Cards);
  // useEffect(()=>
  // {
  //   console.log("UseEffect Called!!");
  // },[searchClick]);


  // const onlineStatus=UseOnline();
  // if(onlineStatus==false)
  //   return(
  // <>
  // <h1>Check your Internet Connection bastard!!!</h1>
  // <img src="https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3amY1ejhvYjZtYWd4amIzcGdxaTczdGNuY3JncHN1bmVrY3d4b20xYiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/wvYNSqBAMDVx8CEYkt/giphy.gif" alt="cat"/>
  // </>
  // )
  const [resList,setresList]=useState(restaurants);
  const filter=resList.filter((res)=>
  {
  
    const value=searchClick.toLowerCase().trim();
    const items=menuData[res.id].dishes.some((dish)=>
    (
      dish.name.toLowerCase().includes(value)
    ));
    return(
      res.name.toLowerCase().includes(value)||res.cuisine.toLowerCase().includes(value)||items
    )
  })
  const update=(event)=>
  {
    setSearchText(event.target.value);
    if(event.target.value==="")
    {
      setsearchClick("");
    }
  }

  const updateClick=()=>
  {
    setsearchClick(searchText);
  }

  const startVoiceSearch=()=>
  {
    const Speech=window.SpeechRecognition||window.webkitSpeechRecognition;
    if(!Speech)
    {
        alert("Voice is not supported in this browser!!!!");
      return;
    }
    const recognition=new SpeechRecognition();
    // It creates a one-time microphone session in the browser.
    recognition.lang="en-IN";
    recognition.start();
// onResult is an event from the Web Speech API — it fires when the browser has recognized speech and converted it to text.
// event is just an object the browser gives you automatically, containing all the info about what the user spoke
    recognition.onresult=(event)=>
    {
//       first [0] → first thing you spoke

// second [0] → best matching guess out of all guesses

// in second [1] denotes the second best matching guess
      const voiceText=event.results[0][0].transcript;
      console.log(voiceText)

      // event.results → the whole collection of everything you spoke
//       event.results is like an array like object
//       event.results = [
//   [
//     { transcript: "biryani", confidence: 0.95 }
//   ]
// ]
      // transcipt is the text verison of it 
      setSearchText(voiceText);
    }


  }
  
  // SHIMMER
  const [loading,setloading]=useState(false);
  useEffect(()=>
  {
    setTimeout(()=>
    {
      setloading(true);
    },1500)
  },[])




  
    const [showFilter,setshowFilter]=useState(false);
      const onlineStatus=UseOnline();
  console.log(onlineStatus);

    const top=()=>
    {
      setresList(restaurants.filter((res)=>parseFloat(res.rating)>=4.4));
      setshowFilter(false);
    }
    const bengali=()=>
    {
      setresList(restaurants.filter((res)=>res.cuisine.toLowerCase().includes("bengali")));
      setshowFilter(false);
    }
    const chinese=()=>
    {
      setresList(restaurants.filter((res)=>res.cuisine.toLowerCase().includes("chinese")));
      setshowFilter(false);
    }

    // THIS IS INSIDE .sort() — we never write this
// if (result > 0) swap
// if (result < 0) don't swap
// if (result === 0) doesn't matter
// const lowToHigh = () => {
//   setresList([...restaurants].sort((a, b) => 
//     parseFloat(a.price.replace("₹", "")) - parseFloat(b.price.replace("₹", ""))
//   ));
//   setshowFilter(false);
// }

// const highToLow = () => {
//   setresList([...restaurants].sort((a, b) => 
//     parseFloat(b.price.replace("₹", "")) - parseFloat(a.price.replace("₹", ""))
//   ));
//   setshowFilter(false);
// }
if(loading==false)
{
  return(
    <Shimmer/>
  )
}

  if(onlineStatus===false)
    return(
  <>
  <h1>Check your Internet Connection bastard!!!</h1>
  </>
  )
  return(
    <>
    <div className="body">
      <motion.div id="src"
       initial={{
    opacity: 0,
    y: -100,
  }}
  animate={{
    opacity: 1,
    y: 0,
  }}
  transition={{
    duration: 1.2,
    delay: 1.2,
  }}>
        <div className="search-box">
        <input type="text" placeholder="Search for food....." value={searchText} onChange={update}></input>
         <button className="voice-btn" onClick={startVoiceSearch}>
           🎤
        </button>
         <button className="src-btn" onClick={updateClick}>
           <img src={search} alt="src"/>
        </button>
        </div>
        <div className="Filter">
         
          {showFilter===true?
          <div id="dropdown">
              <button onClick={top}>⭐ Top Rated</button>
              {/* <button onClick={lowToHigh}>💰 Low to High</button>
              <button onClick={highToLow}>💰 High to Low</button> */}
              <button onClick={bengali}>🍽️ Bengali</button>
              <button onClick={chinese}>🍽️ Chinese</button>
            
          </div>:""
          }
           <button className="filter" onClick={()=>
           {
            setshowFilter(!showFilter);
            setresList(restaurants);
           }}
           >FILTER</button>
        </div>
      </motion.div>

      <div id="rest_Cards">
      {filter.length===0? <h2 className="not-found">No restaurant or food found</h2>:
      filter.map((res)=>(
         res.promoted?<Promoted key={res.id} {...res}/>
         :<Cards key={res.id} {...res}/>
      ))}
      </div>
    </div>
<div className="worldCup">
  <motion.div className="messi-stack"
   initial={{
    x: -350,
    opacity: 0,
  }}
  whileInView={{
    x: 0,
    opacity: 1,
  }}
  transition={{
    duration: 2,
       ease: "anticipate"
  }}
  >
  <img
    className="maradona-gif"
    src="https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExZmRnMzNrZ2lxaGdzaHoyN2xuajM1OGhkcXVnMDBoNTU4cjJvMmRwcCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/lok1uvFDHMwpMOtzYD/giphy.gif"
    alt="Match animation"
  />

  <img className="messi-gif" src="https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExY2d0aHRobmRvN2p5Y3BsaXJwdzV6dngyZ3d0Y3d1MmU2d2FuZmV2eiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/WzR8zb0PN6bUmfz4DW/giphy.gif" alt="Messi" />
</motion.div>


  <div className="worldCup-offer">
    <img className="company-logo" src={Moto} alt="Logo"/>
    <img className="world-logo" src={worldCupLogo} alt="World Cup logo" />

    <h1>Flat 20% Off</h1>
    <h2>During Match Hours</h2>
        <div className="tagline">
    <span>EVERY MATCH</span>
    <span>⚽</span>
    <span>EVERY GOAL</span>
    <span>⚽</span>
    <span>EVERY BITE</span>
  </div>
  </div>

 <motion.div className="messi-stack"
    initial={{
    x: 350,
    opacity: 0,
  }}
  whileInView={{
    x: 0,
    opacity: 1,
  }}
  transition={{
    duration: 2,
       ease: "anticipate"
  }}
  >
  <img
    className="maradona-gif"
    src={Spain2010}
    alt="Match animation"
  />

  <img className="messi-gif"  src={Spain2026} alt="Messi" />
</motion.div>
</div>
    </>
  )
}

export default Body;