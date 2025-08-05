import React, { useState, useContext, useEffect } from "react";
import { StoreContext } from "../../context/StoreContext";
import "./PlaceOrder.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
const PlaceOrder = () => {
  const navigate = useNavigate();
  const { getTotalAmount, food_list, cartItems, token, url } =
    useContext(StoreContext);

  const [data, setData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zipcode: "",
    country: "",
    phone: "",
  });

  const onChangeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;

    setData((data) => ({ ...data, [name]: value }));
  };

  const placeOrderHandler = async (event) => {
    event.preventDefault();

    let orderItems = [];
    food_list.map((item) => {
      if (cartItems[item._id] > 0) {
        let itemInfo = item;
        itemInfo["quantity"] = cartItems[item._id];
        orderItems.push(itemInfo);
      }
    });
    let orderData = {
      address: data,
      items: orderItems,
      amount: getTotalAmount() + 2,
    };
    const response = await axios.post(url + "/api/order/place", orderData, {
      headers: { token },
    });
    if (response.data.success) {
      const session_url = response.data.session_url;
      window.location.replace(session_url);
    }
  };

  useEffect(() => {
    if (!token) {
      navigate("/cart");
      toast.warning("Login Required");
    } else if (getTotalAmount() == 0) {
      navigate("/cart");
      toast.warning("Your Cart is Empty");
    }
  }, [token]);
  return (
    <form onSubmit={placeOrderHandler} className="place-order">
      <div className="place-order-left">
        <p className="place-order-title">Delivery Information</p>
        <div className="multi-fields">
          <input
            onChange={onChangeHandler}
            type="text"
            name="firstName"
            value={data.firstName}
            placeholder="First Name"
          />
          <input
            onChange={onChangeHandler}
            type="text"
            name="lastName"
            value={data.lastName}
            placeholder="Last Name"
          />
        </div>
        <input
          onChange={onChangeHandler}
          type="email"
          name="email"
          value={data.email}
          placeholder="Email Address"
        />
        <input
          onChange={onChangeHandler}
          type="text"
          name="street"
          value={data.street}
          placeholder="Street"
        />
        <div className="multi-fields">
          <input
            onChange={onChangeHandler}
            type="text"
            name="city"
            value={data.city}
            placeholder="City"
          />
          <input
            onChange={onChangeHandler}
            type="text"
            name="state"
            value={data.state}
            placeholder="State"
          />
        </div>
        <div className="multi-fields">
          <input
            onChange={onChangeHandler}
            type="text"
            name="zipcode"
            value={data.zipcode}
            placeholder="Zip Code"
          />
          <input
            onChange={onChangeHandler}
            type="text"
            name="country"
            value={data.country}
            placeholder="Country"
          />
        </div>
        <input
          onChange={onChangeHandler}
          type="text"
          name="phone"
          value={data.phone}
          placeholder="Phone"
        />
      </div>
      <div className="place-order-right">
        <div className="cart-bottom">
          <div className="cart-total">
            <h2>Cart Total</h2>
            <div className="cart-total-details">
              <p>Subtotal</p>
              <p>${getTotalAmount()}</p>
            </div>
            <hr />
            <div className="cart-total-details">
              <p>Delivery Fee</p>
              <p>${getTotalAmount() === 0 ? 0 : 2}</p>
            </div>
            <hr />
            <div className="cart-total-details">
              <b>Total</b>
              <b>${getTotalAmount() === 0 ? 0 : getTotalAmount() + 2}</b>
            </div>
            <button type="submit" onClick={() => navigate("/order")}>
              PROCEED TO PAYMENT
            </button>
          </div>
        </div>
      </div>
    </form>
  );
};

export default PlaceOrder;
