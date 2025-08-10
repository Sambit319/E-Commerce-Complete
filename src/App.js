import React, { useState } from 'react';
import {BrowserRouter as Router ,Routes,Route} from 'react-router-dom';
import NavBar from './components/NavBar';
import Products from './components/Products';
import Cart from './components/Cart';
import ProductDetails from './components/ProductDetails';
import SearchItem from './components/SearchItem';
import { items } from './components/Data';

function App() {
  const [data, setdata] = useState([...items]);
  const [cart, setcart] = useState([]);
  return (
    <Router>
      <NavBar setdata={setdata} cart={cart} />
      <div className="App">
        <Routes>
          <Route path="/" element={<Products cart={cart} setcart={setcart} items={data}/>} />
          <Route path="/product/:id" element={<ProductDetails setcart={setcart} />} /> 
          <Route path ="/search/:searchterm" element ={<SearchItem />} />
          <Route path="/cart" element={<Cart cart={cart} setcart={setcart} />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
