import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home"
import Car from "./pages/Car"
import CarDetails from "./pages/CarDetails"
import CheckoutPage from "./compotents/CheckoutPage"
import Payment from "./compotents/Payment";
import Login from "./compotents/login";
import Signup from "./compotents/Signup";
import Dashboard from "./compotents/Dashboard";


export default function App() {
  return (
    <BrowserRouter>
    <Routes>
        < Route path="/" element={<Home/>}/>
        <Route path ="/car"element = {<Car />}/>
        <Route path ="/cardetails"element = {<CarDetails />}/>
        <Route path="/checkout/:id" element={<CheckoutPage />} />
        <Route path="/payment" element={<Payment />}/>
          <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route 
          path="/dashboard" 
          element={ <Dashboard />}/>
    </Routes>
    </BrowserRouter>
  );
}