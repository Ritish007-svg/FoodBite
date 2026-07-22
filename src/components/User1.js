

// import React from "react"
// class User1 extends React.Component{
//    constructor(props)
//     {
//       super(props);
//       this.state={
//         count:0,
//         count2:1,
//         name:"Default",
//         location:"Default loc"
//       }
//        console.log(`${this.props.name}  constructor`);
//     }
//     async componentDidMount(){
//       console.log(`${this.props.name} Mounted`);
//       const data=await fetch("https://api.github.com/users/Ritish");
//       const jsonFormat=await data.json();
//       this.setState({name:jsonFormat.login,location:jsonFormat.location||"Default locationnn onlyyyyy!!!!",
//         image:jsonFormat.avatar_url
//       });
//     }
//      componentDidUpdate()
//     {
//       console.log(`${this.state.name} UPDATE CALLED!!!!`);
//     }
//     componentWillUnmount()
//     {
//       console.log(`${this.state.name} UNMOUNT CALLED!!!!`);
//     }
//   render(){
//    console.log(`${this.props.name} rendered`);
//   //  const {name,location}=this.props;
//    const {count,count2}=this.state;
//         console.log(this.state.name);
//     return(
//       <>
//      <div className="user-1">
//       <h1>Count:{count}</h1>
//       <button onClick={()=>
//         {
//           //NEVER UPDATE STATE VARIABLES DIRECTLY LIKE this.state.count=this.state.count+1
//           this.setState({
//             count:count+1,
//             count2:count2-1
//           })
//         }
//       }>Count Increase</button>
//       <h1>Count2:{count2}</h1>
//        <h1>Name:{this.state.name}</h1>
  
//        <h1>Chief Executive Officer</h1>
//        <img src={this.state.image} alt="img"/>
//        <h2>Location:{this.state.location}</h2>
//        <h3>Contact:123456789</h3>
//      </div>
//     </>
//     )
//   }
// }


// export default  User1;



// My style

const User1=(props)=>
{
  return(
    <>
    <div className="users">
      <div className="each-user cursor-pointer transition-all duration-500 ease-out hover:shadow-[0_0_30px_rgba(217,70,239,0.6)] hover:border-yellow-400 hover:-translate-y-2 hover:scale-102 bg-black/40  border-yellow-600/40 rounded-xl p-6 border-4 w-130">
      <img src={props.image} alt={props.name} className="w-37.5 h-37.5 rounded-full object-cover  shadow-[0_0_40px_rgba(217,70,239,0.8)]"/>
      <h1 className="text-amber-300">{props.name}</h1>
      <h2>{props.designation}</h2>
      <h3>{props.bio}</h3>
      {props.linkedin && (
  <a className="text-[rgba(245,230,168,0.92)] hover:text-yellow-400  text-xl" href={props.linkedin} target="_blank">
    LinkedIn
  </a>
)}
      </div>
    </div>
    </>
  )
}

export default User1;