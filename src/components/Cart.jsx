import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { clearCart, selectCartItems } from "../redux/cartSlice";
import { Link } from "react-router-dom";
import { toast, ToastContainer, Bounce } from "react-toastify";

const Cart = () => {
  const dispatch = useDispatch();
  const cartItem = useSelector(selectCartItems);
  console.log(cartItem);
  return (
    <>
      <ToastContainer />
      <div className="container text-center" style={{ width: "700px" }}>
        {cartItem.length == 0 && (
          <div className="column">
            <h1>Your Cart is Empty</h1>
            <Link
              to={"/"}
              className="btn btn-warning"
              style={{ width: "200px", marginLeft: "60px", marginTop: "30px" }}
            >
              Continue Shopping...
            </Link>
          </div>
        )}

        <div className="container1">
          {cartItem.map((data) => (
            <div key={data.id} className="container my-5">
              <div
                className="card mb-5 bg-dark text-light text-center cart-card"
                style={{ width: "650px" }}
              >
                <div className="row g-0">
                  <div className="col-md-4">
                    <div className="p-3">
                      <img
                        src={data.imgSrc}
                        className="img-fluid rounded-start"
                        alt="..."
                        style={{ borderRadius: "10px" }}
                      />
                    </div>
                  </div>
                  <div className="col-md-8">
                    <div className="card-body">
                      <h5 className="card-title">{data.title}</h5>
                      <p className="card-text">{data.description}</p>
                      <button className="btn btn-primary mx-3">
                        {data.price} ₹
                      </button>
                      <button className="btn btn-warning">Buy Now</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {cartItem.length != 0 && (
            <button
              onClick={() => {
                dispatch(clearCart());
                toast.success("Cart Cleared", {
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
              }}
              className="btn btn-warning my-5"
            >
              Clear Cart
            </button>
          )}
        </div>
      </div>
    </>
  );
};

export default Cart;
