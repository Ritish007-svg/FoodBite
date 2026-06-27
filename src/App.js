
import React from "react";
import ReactDOM from "react-dom/client";
import Header from "./components/Header";
import Body from "./components/Body";
import Footer from "./components/Footer";
import About from "./components/About";
import Cart from "./components/Cart";
import Invalid from "./components/InvalidURL";
import Bug from "./components/Error";
import Rest from "./components/ResMenu"
import { createBrowserRouter,RouterProvider,Outlet} from "react-router-dom";
import "./style.css";
const App=()=>
{
  return(
  <div>
    <Header/>
    <Outlet/>
    <Footer/>
  </div>
  )
}
//  createBrowserRouter is a list of objs
const Router=createBrowserRouter([
  {
    path:"/",
    element:<App/>,
    errorElement:<Bug/>,
  
  children:[
    {
      path:"/",
      element:<Body/>,
    },
    // or
    // { index: true, element: <Body/> }  
  {
    path:"/about",
    element:<About/>,

  },
  {
    path:"/cart",
    element:<Cart/>,

  },
  {
    path:"/restaurants/:resID",
    element:<Rest/>
  }
],
  },
  // "*" is exactly right: it just checks if the URL matched any earlier route; if not, it renders itself. No error involved, ever.
  {
    path:"*",
    element:<Invalid/>,

  }
  
]);
const root=ReactDOM.createRoot(document.getElementById("root"));
root.render(<RouterProvider router={Router}/>);

