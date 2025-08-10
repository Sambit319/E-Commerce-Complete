import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { items } from "./Data";
import { useState } from "react";
function NavBar({ setdata, cart }) {
  const location = useLocation();
  const [SearchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();
  function filterByCategory(category) {
    const element = items.filter((item) => item.category === category);
    setdata(element);
  }

  function filterByPrice(price) {
    const element = items.filter((item) => item.price >= price);
    setdata(element);
  }
  const handleSubmit = (e) => {
    e.preventDefault();
    navigate(`/search/${SearchTerm}`);
  };
  return (
    <>
      {location.pathname !== "/" && location.pathname !== "/login" && (
        <div className="nav-bar">
          <Link
            to="/products"
            className="brand"
            style={{ outline: "none", textDecoration: "none", color: "white" }}
          >
            E-Cart
          </Link>
          <form className="search-bar" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Search Products..."
              value={SearchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
              }}
            />
          </form>
          <Link
            to="/cart"
            className="cart"
            style={{ outline: "none", textDecoration: "none", color: "white" }}
          >
            <button type="button" className="btn btn-primary position-relative">
              Cart
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                {cart.length}
                <span className="visually-hidden"></span>
              </span>
            </button>
          </Link>
          <Link
            to="/UserProfile"
            className="user-profile"
            style={{ outline: "none", textDecoration: "none", color: "white" }}
          >
            <button type="button" className="btn btn-primary" style={{textDecoration: "none"}}>
              User Profile
            </button>
          </Link>
        </div>
      )}
      <header>
        {location.pathname !== "/" && location.pathname !== "/login" && location.pathname !=='/UserProfile' && location.pathname !=='/cart' &&(
          <div className="nav-bar-wrapper">
            <div className="items">Filter by {"->"}</div>
            <div
              className="items"
              onClick={() => {
                setdata(items);
              }}
              style={{ cursor: "pointer" }}
            >
              No Filter
            </div>
            <div
              className="items"
              onClick={() => {
                filterByCategory("mobiles");
              }}
              style={{ cursor: "pointer" }}
            >
              Mobiles
            </div>
            <div
              className="items"
              onClick={() => {
                filterByCategory("laptops");
              }}
              style={{ cursor: "pointer" }}
            >
              Laptops
            </div>
            <div
              className="items"
              onClick={() => {
                filterByCategory("tablets");
              }}
              style={{ cursor: "pointer" }}
            >
              Tablets
            </div>
            <div
              className="items"
              onClick={() => {
                filterByPrice(29999);
              }}
              style={{ cursor: "pointer" }}
            >
              {">="}29999
            </div>
            <div
              className="items"
              onClick={() => {
                filterByPrice(49999);
              }}
              style={{ cursor: "pointer" }}
            >
              {">="}49999
            </div>
            <div
              className="items"
              onClick={() => {
                filterByPrice(69999);
              }}
              style={{ cursor: "pointer" }}
            >
              {">="}69999
            </div>
            <div
              className="items"
              onClick={() => {
                filterByPrice(89999);
              }}
              style={{ cursor: "pointer" }}
            >
              {">="}89999
            </div>
          </div>
        )}
      </header>
    </>
  );
}

export default NavBar;
