// const Abt=(()=>
// {

//   return(
//     <>
//     <div className="user-1">
//       <h1>Ritish Karmakar</h1>
//       <h1>Chief Executive Officer</h1>
//       <h2>Location:@Dehradun</h2>
//       <h3>Contact:123456789</h3>
//     </div>
//     </>
//   )
// })

import React from "react"
class User1 extends React.Component{
   constructor(props)
    {
      super(props);
      this.state={
        count:0,
        count2:1
      }
       console.log(`${this.props.name}  constructor`);
    }
    componentDidMount(){
      console.log(`${this.props.name} Mounted`);
    }
  render(){
   console.log(`${this.props.name} rendered`);
   const {name,location}=this.props;
   const {count,count2}=this.state;
    return(
      <>
     <div className="user-1">
      <h1>Count:{count}</h1>
      <button onClick={()=>
        {
          //NEVER UPDATE STATE VARIABLES DIRECTLY LIKE this.state.count=this.state.count+1
          this.setState({
            count:count+1,
            count2:count2-1
          })
        }
      }>Count Increase</button>
      <h1>Count2:{count2}</h1>
       <h1>Name:{name}</h1>
       <h1>Chief Executive Officer</h1>
       <h2>Location:{location}</h2>
       <h3>Contact:123456789</h3>
     </div>
    </>
    )
  }
}


export default  User1;