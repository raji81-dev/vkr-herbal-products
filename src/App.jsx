
import {BrowserRouter ,Routes, Route} from 'react-router-dom'
import Login from './components/login'

import Signup from './components/signup'
import Home from './components/home'
import CategoriesPage from './components/CategoriesPage';

import ContactPage  from './components/ContactPage';
import ProfilePage from './components/ProfilePage';
import CartPage from './components/CartPage';
import CheckoutPage from "./components/CheckoutPage";
import OrderPlaced from './components/OrderPlaced';
import React, { useState } from 'react';
function App() {
  const [userName, setUserName] = useState("");
  // Cart page items
  const [cart, setCart] = useState([]);
  console.log("Cart items in App:", cart);


  
  //update qunatity
  const updateQuantity = (id, newQuantity) => {
    setCart(prevCart => prevCart.map(item =>
        item.id === id ? { ...item, quantity: newQuantity } : item
    ));
};
  //Remvove cart
  const addToCart = (product) => {
  setCart((prevCart) => {
    if (prevCart.some((item) => item.id === product.id)) {
      return prevCart.map((item) =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      );
    } else {
      return [...prevCart, { ...product, quantity: 1 }];
    }
  })
};

const removeFromCart = (index) => {
  setCart((prevCart) => {
    return prevCart.filter((_, i) => i !== index);
  });
};
  return (
    <BrowserRouter>
    {/* <nav>
       <Link to={'/login'}>Login</Link>
      <Link to={'/Signup'}>Signup</Link>
    </nav> */}
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/Signup" element={<Signup setUserName={setUserName} />} />
      <Route path='/login' element={<Login />} />
      <Route path="/categories" element={<CategoriesPage addToCart={addToCart} />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route
  path="/home"
  element={<Home cart={cart} addToCart={addToCart} />}
/>

     <Route path="/profile" element={<ProfilePage userName={userName} />} />
     <Route path="/cart" element={<CartPage cart={cart} removeFromCart={removeFromCart} updateQuantity={updateQuantity} />}  />
     <Route
  path="/cart"
  element={
    <CartPage
      cart={cart}
      removeFromCart={removeFromCart}
    />
  }
/>
     <Route path="/checkout" element={<CheckoutPage  CartPage cart={cart}/>} />
     <Route path="/orderplaced" element={<OrderPlaced cart={cart} />}/>
     
    </Routes>
    </BrowserRouter>
    
  )
}

export default App
