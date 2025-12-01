import { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './Home'
import Auth from './Auth'
import { ToastContainer } from 'react-toastify'
import Admin from './Admin'
import Add from './Add'
import AllProduct from './AllProducts'
import ProductDetails from './ProductDetails'
import Buy from './Buy'
import Orders from './Orders'
function App() {


  return (
    <>
     <ToastContainer
        position="top-center"
        autoClose={5000}
        closeOnClick={false}
        theme="colored"
      />
      <Routes>
         <Route path={"/"} element={<Home/>} />
           <Route path={"/login"} element={<Auth/>} />
             <Route path={"/register"} element={<Auth insideregister={true}/>} />
                <Route path={"/admin"} element={<Admin/>} />
                  <Route path={"/add"} element={<Add/>} />
                     <Route path={"/all"} element={<AllProduct/>} />
                         <Route path={"/product/:id"} element={<ProductDetails/>} />
                           <Route path={"/order/:id"} element={<Buy/>} />
                           <Route path={"/orders"} element={<Orders/>} />
        
      </Routes>
    </>
  )
}

export default App
