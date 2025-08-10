import { Link } from "react-router-dom";
// import { items } from "./Data";
import { ToastContainer, toast } from "react-toastify";

function Products({ items, cart, setcart }) {
  const addToCart = (id, price, title, description, imgSrc) => {
    const obj = { id, price, title, description, imgSrc };
    setcart((prev) => [...prev, obj]);
    console.log("Added to cart:", obj);
    toast.success("Item added to cart", {
      position: "top-right",
      autoClose: 1500,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
    });
  };
  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={1500}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
      />
      <div className="container my-5">
        <div className="row">
          {items.map((item) => (
            <div
              key={item.id}
              className="col-md-4 d-flex justify-content-center"
            >
              <div
                className="card shadow-sm"
                style={{ width: "18rem", margin: "10px" }}
              >
                <Link to={`/product/${item.id}`}>
                  <img
                    src={item.imgSrc}
                    className="card-img-top"
                    alt={item.title}
                    style={{ height: "200px", objectFit: "cover" }}
                  />
                </Link>
                <div className="card-body">
                  <h5 className="card-title">{item.title}</h5>
                  <p className="card-text mb-3">
                    <strong>Category:</strong> {item.category} <br />
                    <strong>Price:</strong> ₹{item.price}
                  </p>
                  <div className="d-flex">
                    <a href={item.amazonLink}>
                      <button className="btn btn-success flex-fill me-2">
                        Buy Now
                      </button>
                    </a>
                    <button
                      className="btn btn-warning flex-fill"
                      onClick={() => {
                        addToCart(
                          item.id,
                          item.price,
                          item.title,
                          item.description,
                          item.imgSrc
                        );
                      }}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Products;
