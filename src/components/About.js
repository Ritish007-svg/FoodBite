// import User1 from "./User1";
// import React from "react";

// class About extends React.Component
// {
//   constructor(props)
//   {
//     super(props)
//     console.log("Parent Constructor");
//   }
//     componentDidMount(){
//       console.log("Parent Constructor Mounted");
//     }
//     componentDidUpdate()
//     {
//       console.log("Parent Update called!!");
//     }
//      componentWillUnmount()
//     {
//       console.log(`Parent UNMOUNT CALLED!!!!`);
//     }
//   render(){
//     console.log("PARENT render")
//     return(
//         <>
//    <h1>Wallah HU!!!</h1>;
//    <User1 name="First class " location={"@Dehradun"}/>
//    <User1 name="Second class" location={"USA"}/>
//     </>
//     )
//   }
// }

// export default About;


// MY STYLE

import User1 from "./User1";
import Poku from "url:../images/poku.png";
import Akshay from "url:../images/akshay.jpg";
import Supratik from "url:../images/supratik.png";
import Sreya from "url:../images/sreya.png";
import Anupurba from "url:../images/anupurba.jpeg";
import Poorvi from "url:../images/poorvi.jpeg";
import ReviewData from "./Reviews_Data";
import Review from "./Review";
const About=()=>
{
  return(
    <>
    <div className="flex flex-wrap gap-4 justify-between align-middle p-10 m-10 bg-linear-to-b from-black to-yellow-950 text-[rgba(245,230,168,0.92)] rounded-xl font-playfair shadow-xl gap-y-8  ">
    <User1 
  name="Ritish Karmakar" 
  designation="CEO" 
  bio="Frontend Developer & UI/UX Designer building clean, user-first interfaces." 
  image={Poku}
  linkedin="https://www.linkedin.com/in/ritish-karmakar-625532376/" 
/>
    <User1 
  name="Akshay Saini" 
  designation="CTO" 
  bio="Founder of NamasteDev.com and a full-time teacher on YouTube " 
  image={Akshay}
  linkedin="https://www.linkedin.com/in/akshaymarch7/" 
/>
   <User1 
  name="Supratik Mandal" 
  designation="Head of Operations" 
  bio="Specialization in Artificial Intelligence and Machine Learning" 
  image={Supratik}
  linkedin="https://www.linkedin.com/in/supratik-mandal-700537384/" 
/>
  <User1 
  name="Sreya S" 
  designation="Head of Design" 
  bio="Driven by curiosity and creativity, always learning and growing as a well-rounded designer." 
  image={Sreya}
  linkedin="https://www.linkedin.com/in/sreya-s-aa6a2336b/" 
/>
 <User1 
  name="Anupurba Baidya" 
  designation="Head of Marketing " 
  bio="Passionate about storytelling and strategy that turns customers into loyal fans." 
  image={Anupurba}
  linkedin="https://www.linkedin.com/in/anupurba-baidya-ba183940a/" 
/>
 <User1 
  name="Pandraju Poorvi Pravallika" 
  designation="Head of Logistics" 
  bio="Optimizes delivery networks for speed, reliability, and efficiency." 
  image={Poorvi}
  linkedin="https://www.linkedin.com/in/pandraju-poorvi-pravallika-327aa82b7/"
/>
  </div>

  {/* <div className="inspirations bg-linear-to-b from-black via-[#140800] to-[#2b1200] w-full h-150 rounded-2xl"> */}
  <div className="inspirations bg-linear-to-b from-black via-[#140800] to-[#2b1200] w-full h-150 rounded-2xl overflow-hidden">
    <h1 className="text-amber-300 text-center mt-10 ">CUSTOMER TESTIMONIALS</h1>
    <div className="marquee flex gap-8  flex-nowrap w-max">
   {[...ReviewData,...ReviewData].map((rev,index)=>
   (
      <Review key={index} {...rev} />
   ))}
   </div>
  </div>
    </>
  )
}

export default About;

  