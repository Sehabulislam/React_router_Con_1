import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from 'react-router/dom'
import { createBrowserRouter } from 'react-router'
import Contact from './Pages/Contact.jsx'
import About from './Pages/About.jsx'
import Home from './Pages/Home.jsx'
import RootLayout from './Layouts/RootLayout.jsx'
import News from './Pages/News.jsx'
import PlantDetails from './Pages/PlantDetails.jsx'
import Page404 from './Pages/Page404.jsx'
import axios from 'axios'
import Loading from './Components/Loading.jsx'
import Cart from './Pages/Cart.jsx'

const router = createBrowserRouter([
  {
    path : '/',
    Component: RootLayout,
    hydrateFallbackElement : <Loading/> ,
    children:[
      {
      path : '/',
      Component: Home
      },
      {
      path : '/home',
      loader : () => axios('https://openapi.programming-hero.com/api/plants'),
      Component: Home,
      },
      {
      path : '/contact',
      element : <Contact></Contact>
      },
      {
      path : '/about',
      element : <About></About>
      // Component : Loading
      },
      {
      path : '/cart',
      element : <Cart/>
      // Component : Loading
      },
      {
        path : '/news',
        loader: () => fetch('https://news-api-fs.vercel.app/api/categories/main'),
        Component : News,
      },
      {
      path : '/plant-details/:id',
      loader: ({params}) => 
        axios(`https://openapi.programming-hero.com/api/plant/${params.id}`),
      element : <PlantDetails></PlantDetails>
      },
      {
      path : '*',
      element : <Page404></Page404>
      },
    ]
  },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)
