import { createBrowserRouter } from "react-router";
import About from "../Pages/About";
import Blogs from "../Pages/Blogs";
import Contact from "../Pages/Contact";
import Home from "../Pages/Home";
import MainLayouts from "../Layouts/MainLayouts";


export const router = createBrowserRouter([
    {
      path: '/',
      Component:MainLayouts,
      errorElement: <p>This is an error</p>,
      children:[
        { 
            path: '/',
            Component: Home,
            loader: () =>fetch('/lawdata.json')
        },
        {
          path: '/about',
          Component: About,
        },
        {
          path: '/blogs',
          Component: Blogs,
         },
         {
           path: '/contact',
           Component: Contact,
         }
      ]
    },
   
    
  ])
  