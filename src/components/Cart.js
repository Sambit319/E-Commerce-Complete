import React from "react";
import { useNavigate } from "react-router-dom";
function Cart({ cart, setcart }) {
  const navigate = useNavigate();
  const removeFromCart = (id) => {
    setcart(cart.filter((item) => item.id !== id));
  };

  return (
    <div className="container py-5">
      <h2 className="text-center mb-4">🛒 Your Cart</h2>

      <div className="d-flex flex-wrap justify-content-center">
        {cart && cart.length > 0 ? (
          cart.map((item) => (
            <div
              key={item.id}
              className="card shadow-lg border-0 mb-4"
              style={{
                maxWidth: "540px",
                margin: "15px",
                borderRadius: "15px",
                overflow: "hidden",
              }}
            >
              <div className="row g-0 align-items-center">
                <div className="col-md-4">
                  <img
                    src={item.imgSrc}
                    className="img-fluid"
                    alt={item.title}
                    style={{
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                </div>
                <div className="col-md-8">
                  <div className="card-body">
                    <h5 className="card-title fw-bold">{item.title}</h5>
                    <p className="card-text text-muted">
                      {item.description}
                    </p>
                    <p className="fw-semibold text-success fs-5">
                      ₹{item.price}
                    </p>
                    <button
                      className="btn btn-danger w-100"
                      onClick = {()=>{removeFromCart(item.id)}}
                    >
                      ❌ Remove from Cart
                    </button>

                    <div className="d-flex m-5">
                      <a href={item.amazonLink}>
                        <button className="btn btn-warning flex-fill me-2">
                          Checkout
                        </button>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <>
          <h4 className="text-muted" style={{display: "flex", justifyContent: "center"}}>Your cart is empty 🛍</h4>
          <button className="btn btn-primary" onClick={() => navigate("/")} >
            Continue Shopping 
          </button>
          </>
        )}
      </div>
    </div>
  );
}

export default Cart;
