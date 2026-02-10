import React from "react";
import { Products } from "../data";
import { useSelector, useDispatch } from "react-redux";
import { addToCart, selectCartItems } from "../redux/cartSlice";
import { toast, ToastContainer, Bounce } from "react-toastify";

const Product = () => {
  const dispatch = useDispatch();
  const cartItem = useSelector(selectCartItems);
  console.log(cartItem);

  const handleAddToCart = (data) => {
    dispatch(addToCart(data));
    toast.success("Item Added To Cart", {
      position: "top-right",
      autoClose: 2000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
      transition: Bounce,
    });
  };
  return (
    <>
      <ToastContainer />
      <div className="container"></div>
      <div className="row">
        {Products.map((data) => (
          <div key={data.id} className="container col-md-4 my-5 ">
            <div className="card bg-dark product-card" style={{ width: "18rem" }}>
              <div className="p-2 d-flex justify-content-center align-items-center">
                <img
                  src={data.imgSrc}
                  className="card-img-top"
                  style={{
                    width: "200px",
                    height: "200px",
                    borderRadius: "10px",
                  }}
                />
              </div>
              <div className="card-body text-light text-center">
                <h5 className="card-title">{data.title}</h5>
                <p className="card-text">{data.description}</p>
                <button className="btn btn-primary mx-3">{data.price} ₹</button>
                <button
                  className="btn btn-warning"
                  onClick={() => handleAddToCart(data)}
                >
                  Add To Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default Product;
