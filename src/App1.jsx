import React from 'react'
import { RouterProvider } from 'react-router-dom'
import routes from './Routes'
import './App.css'
import ReadMore from './ReadMore'
import AddCart from './AddCart'

const App1 = () => {
  return (
    <RouterProvider router={routes}> </RouterProvider>
    // <AddCart></AddCart>
  )
}
export default App1