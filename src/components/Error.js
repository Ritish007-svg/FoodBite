import { useRouteError } from "react-router-dom";

const Bug=(()=>
{
  const err=useRouteError();
  console.log(err);
  return(
    <>
    <h1>ERROR WHILE LOADING THE PAGE!!!!</h1>
      <img src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOXZsZW1wYXUyc2RzaWRzeDQ0MGl1bmFpbnVpa3BwbDE3ZWJjcm9yeSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/FM57qpxeflq5Woi0Bj/giphy.gif" alt="dnc"/>
    </>
  )
})

export default Bug;