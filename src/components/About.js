import User1 from "./User1";
// const Abt=(()=>
// {

//   return(
//     <>
//     <h1>Wallah HU!!!</h1>;
//     <User1 name="Akshay Saini from class" location={"@Dehradun"}/>
//     </>
//   )
// })

// export default Abt;\
import React from "react";

class About extends React.Component
{
  constructor(props)
  {
    super(props)
    console.log("Parent Constructor");
  }
    componentDidMount(){
      console.log("Parent Constructor Mounted");
    }
  render(){
    console.log("PARENT render")
    return(
        <>
   <h1>Wallah HU!!!</h1>;
   <User1 name="First class " location={"@Dehradun"}/>
   <User1 name="Second class" location={"USA"}/>
    </>
    )
  }
}

export default About;