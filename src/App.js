import React, { useState } from 'react';
import {BrowserRouter as Router ,Routes,Route} from 'react-router-dom';
import NavBar from './components/NavBar';
import Products from './components/Products';
import Cart from './components/Cart';
import ProductDetails from './components/ProductDetails';
import SearchItem from './components/SearchItem';
import { items } from './components/Data';
import Register from './components/Register';
import Login from './components/Login';
import UserProfile from './components/UserProfile';
function App() {
  const [data, setdata] = useState([...items]);
  const [cart, setcart] = useState([]);
  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
  return (
    <Router>
      <NavBar setdata={setdata} cart={cart} />
      <div className="App">
        <Routes>
          <Route path="/" element = {<Register/>}/>
          <Route path= "/UserProfile" element ={<UserProfile currentUserEmail = {loggedInUser?.email} />}/>
          <Route path="/login" element={<Login />} />
          <Route path="/products" element={<Products cart={cart} setcart={setcart} items={data}/>} />
          <Route path="/product/:id" element={<ProductDetails setcart={setcart} />} /> 
          <Route path ="/search/:searchterm" element ={<SearchItem />} />
          <Route path="/cart" element={<Cart cart={cart} setcart={setcart} />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
