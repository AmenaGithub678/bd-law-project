import { createBrowserRouter } from "react-router";
import About from "../Pages/About";
import Blogs from "../Pages/Blogs";
import Contact from "../Pages/Contact";
import Home from "../Pages/Home";
import MainLayouts from "../Layouts/MainLayouts";
import LawyerDetails from "../Pages/LawyerDetails";

export const router = createBrowserRouter([
    {
      path: '/',
      Component:MainLayouts,
      errorElement: <Contact/>,
      children:[
        { 
            path: '/',
            Component: Home,
            loader: () =>fetch('../lawdata.json')
        },
        {
          path: '/about',
          Component: About,
        },
        {
          path: '/blogs',
          Component: Blogs,
          loader: () =>fetch('/Blogdata.json')
         },
         {
           path: '/contact',
           Component: Contact,
         },
         {
          path: '/lawyer-details/:id',
          Component: LawyerDetails,
          loader: ()=>fetch('../lawdata.json')
        }
      ]
    },
   
    
  ])
  