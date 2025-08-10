import React from "react";
import { useParams } from "react-router-dom";
import { items } from "./Data";

function SearchItem() {
  const { searchterm } = useParams();

  const item = items.filter(
    (item) =>
      item.category.toLowerCase() === searchterm.toLowerCase() ||
      item.name.toLowerCase() === searchterm.toLowerCase()
  );

  return (
    <div className="container py-5">
      <h1 className="text-center mb-4">🔍 Search Results</h1>
      <p className="text-center text-muted">
        Showing results for: <strong>{searchterm}</strong>
      </p>

      {item.length > 0 ? (
        <div className="row justify-content-center">
          {item.map((product) => (
            <div
              key={product.id}
              className="col-md-4 col-sm-6 col-10 mb-4 d-flex justify-content-center"
            >
              <div
                className="card shadow-lg border-0"
                style={{
                  width: "18rem",
                  borderRadius: "15px",
                  overflow: "hidden",
                }}
              >
                <img
                  src={product.imgSrc}
                  alt={product.name}
                  className="card-img-top"
                  style={{
                    height: "200px",
                    objectFit: "cover",
                  }}
                />
                <div className="card-body">
                  <h5 className="card-title fw-bold">{product.title}</h5>
                  <p className="card-text text-muted mb-2">
                    Category: {product.category}
                  </p>
                  <p className="fw-semibold text-success fs-5">
                    ₹{product.price}
                  </p>
                  <button className="btn btn-primary w-100">Add to Cart</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <h4 className="text-center text-danger mt-5">No results found 😔</h4>
      )}
    </div>
  );
}

export default SearchItem;

