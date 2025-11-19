import React from 'react';
import List from './pages/list'
import Home from './pages/home'
import {LayoutCommon,LayoutAuth} from './pages/common'
import Profile from './pages/profile';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import SinglePage from './pages/singlePage';
import Register from './pages/register';
import Login from './pages/login';
import UpdateProfile from './pages/updateProfile';
import NewPost from './pages/newPost';
import { listPageLoader, profilePageLoader, singlePageLoader } from './library/loader';
import About from './pages/about';
import Contact from './pages/contact';
const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <LayoutCommon/>,
      children:[
        {
          path:"/",
          element:<Home/>
        },
        {
          path:"/list",
          element:<List/>,
          loader:listPageLoader
        },
        {
          path:"/:id",
          element:<SinglePage/>,
          loader:singlePageLoader
        },
        {
          path:"/register",
          element:<Register/>
        },
        {
          path:"/login",
          element:<Login/>
        },
        {
          path:"/about",
          element:<About/>
        },
        {
          path:"/contact",
          element:<Contact/>
        }
      ]
    },
    {
      path:"/",
      element:<LayoutAuth/>,
      children:[
        {
          path:"/profile",
          element:<Profile/>,
          loader:profilePageLoader,
        },
        {
          path:"/profile/update",
          element:<UpdateProfile/>
        },
        {
          path:"/create",
          element:<NewPost/>
        },
      ]
    }
  ]);

  return (
    <RouterProvider router={router} />
  );
};

export default App;
