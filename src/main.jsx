import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Root from './components/Root.jsx'
import Home from './components/Home.jsx'
import Mobiles from './components/Mobiles.jsx'
import Laptops from './components/Laptops.jsx'
import Users from './components/Users.jsx'
import Users2 from './components/Users2.jsx'
import UsersDetails from './components/UsersDetails.jsx'
import Posts from './components/Posts.jsx'
import PostDetails from './components/PostDetails.jsx'

const userPromise = fetch('https://jsonplaceholder.typicode.com/users')
.then(res => res.json())

const router = createBrowserRouter([
  {
    path:'/',
    element: <div>Welcome to react router</div>
  },
  {
    path:'about',
    element: <div>about me here</div>
  },
  {
    path:'Blogs',
    element:<div>Blog content is here</div>
  },
  {
   path:'/',
   Component:Root,
   children:[
    {
      index:true, Component:Home
    },
    {
      path:'Mobiles',Component:Mobiles
    },
    {
      path:'Laptops', Component:Laptops
    },
    {
      path:'Users',
      loader: () => fetch('https://jsonplaceholder.typicode.com/users'),
      Component:Users
    },
    {
      path:'Users2',
      element:<Suspense fallback ={<span>Loading........</span>}>
        <Users2 userPromise={userPromise}></Users2>
      </Suspense>
    },
     {
    path:'users/:userId',
    loader: async({params}) => fetch(`https://jsonplaceholder.typicode.com/users/${params.userId}`),
    Component: UsersDetails
  },
  {
    path:'Posts',
    loader: () => fetch ('https://jsonplaceholder.typicode.com/posts'),
    Component: Posts
  },
  {
    path:'posts/:postId',
    loader: ({params}) =>fetch(`https://jsonplaceholder.typicode.com/posts/${params.postId}`),
    Component:PostDetails
  }
   ]
  },
  {
    path:'/app2',
    element:<App></App>
  },
 {
  path:'*',
  element: <h3>Not found: 404 status</h3>
 }

])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)
