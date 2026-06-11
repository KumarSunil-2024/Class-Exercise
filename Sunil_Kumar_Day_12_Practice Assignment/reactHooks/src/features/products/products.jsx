import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts, updateProduct } from "./productSlice";

function Products() {
  const dispatch = useDispatch();
  const { items, status } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <div>
      <h2>Products</h2>

      {status === "loading" && <p>Loading...</p>}
      {status === "failed" && <p>Error</p>}

      <div>
        {items.map((p) => (
          <div key={p.id} className="card">
            <img src={p.image} />
            <h4>{p.title}</h4>
            <p>${p.price}</p>
            <button
              onClick={() =>
                dispatch(updateProduct({ ...p, title: "Updated" }))
              }
            >
              Update
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;
