import React from 'react';
import { useParams } from 'react-router-dom';
import { items } from './Data';
import { ToastContainer, toast } from 'react-toastify';
function ProductDetails({setcart}) {
  const { id } = useParams();
  const product = items.find((item) => item.id === parseInt(id));
  const relatedProducts = items.filter(
    (item) => item.category === product.category && item.id !== product.id
  );

  if (!product) {
    return <h2 className="text-center my-5 text-danger">Product not found</h2>;
  }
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
      {/* Product Details */}
      <div className="card shadow-lg p-4 mb-5 rounded text-center">
        <img
          src={product.imgSrc}
          alt={product.name}
          className="mx-auto mb-4 img-fluid rounded"
          style={{ maxWidth: '300px', height: 'auto' }}
        />
        <h2 className="fw-bold">{product.name}</h2>
        <p className="text-muted">{product.description}</p>
        <h4 className="text-success">₹{product.price}</h4>
        <p>
          <span className="badge bg-primary">{product.category}</span>
        </p>
        <button className="btn btn-warning px-4 py-2 mt-3" onClick={()=>{addToCart(product.id, product.price, product.name, product.description, product.imgSrc)}}>Add to Cart</button>
      </div>

      {/* Related Products */}
      <h2 className="mb-4">You may also like</h2>
      <div className="row g-4">
        {relatedProducts.map((item) => (
          <div key={item.id} className="col-md-4">
            <div className="card shadow-sm h-100 text-center p-3">
              <img
                src={item.imgSrc}
                alt={item.name}
                className="mx-auto mb-3 img-fluid rounded"
                style={{
                  maxWidth: '200px',
                  height: 'auto',
                  transition: 'transform 0.3s',
                }}
                onMouseOver={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
                onMouseOut={(e) => (e.currentTarget.style.transform = 'scale(1)')}
              />
              <h5>{item.name}</h5>
              <p className="text-muted">{item.description}</p>
              <h6 className="text-success">₹{item.price}</h6>
              <button className="btn btn-outline-primary mt-auto" onClick={() => addToCart(item.id, item.price, item.name, item.description, item.imgSrc)}>Add to Cart</button>
            </div>
          </div>
        ))}
      </div>
    </div>
    </>
  );
}

export default ProductDetails;
