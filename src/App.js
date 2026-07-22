
import React, { lazy, Suspense, useEffect } from "react";
import ReactDOM from "react-dom/client";
import Header from "./components/Header";
import Body from "./components/Body";
import Footer from "./components/Footer";
import About from "./components/About";
import Cart from "./components/Cart";
import Invalid from "./components/InvalidURL";
import Bug from "./components/Error";
import Rest from "./components/ResMenu";
import Shimmer from "./components/Shimmer";
import UserContext from "./utils/userContextLogged";
import { useState } from "react";
import { createContext } from "react";
import AppStore from "./utils/AppStore";
import { Provider } from "react-redux";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import "./style.css";



const Veggies = lazy(() =>
  import("../src/components/Grocery"));

const App = () => {
  const [username, setusername] = useState();
  useEffect(() => {
    const data = {
      name: ""
    }
    setusername(data.name);
  }, [])
  return (
    <div>
      <Provider store={AppStore}>
        <UserContext.Provider value={{ user: username, setusername }}>
          <Header />
          <Outlet />
          <Footer />
        </UserContext.Provider>
      </Provider>
    </div>
  )
}
//  createBrowserRouter is a list of objs
const Router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <Bug />,

    children: [
      {
        path: "/",
        element: <Body />,
      },
      // or
      // { index: true, element: <Body/> }  
      {
        path: "/about",
        element: <About />,

      },
      {
        path: "/cart",
        element: <Cart />,

      },
      {
        path: "/GROCERY",
        element: <><Suspense fallback={<Shimmer />}>
          <Veggies />
        </Suspense></>,

      },
      {
        path: "/restaurants/:resID",
        element: <Rest />
      }
    ],
  },
  // "*" is exactly right: it just checks if the URL matched any earlier route; if not, it renders itself. No error involved, ever.
  {
    path: "*",
    element: <Invalid />,

  }

]);
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<RouterProvider router={Router} />);

