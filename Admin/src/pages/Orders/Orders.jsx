import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Orders.css";
import { assets } from "../../assets/assets";
import { toast } from "react-toastify";

const Orders = ({ path }) => {
  const [orders, setOrders] = useState([]);
  const fetchAllOrders = async () => {
    const response = await axios.get(path + "/api/order/listOrders");
    if (response.data.success) {
      setOrders(response.data.orderLists);
      console.log(response.data.orderLists);
    } else {
      toast.error("Error");
    }
  };
  useEffect(() => {
    fetchAllOrders();
  }, []);

  const updateStatusHandler = async (event, orderId) => {
    const response = await axios.post(path + "/api/order/status", {
      orderId,
      status: event.target.value,
    });
    if (response.data.success) {
      await fetchAllOrders();
    } else {
      toast.error(response.data.message);
    }
  };
  return (
    <div className="orders-list">
      <h2>All Orders</h2>
      <div className="container">
        {orders.map((order, index) => {
          return (
            <div key={index} className="order-item">
              <img src={assets.parcel_icon} alt="" />
              <div>
                {order.items.map((item, index) => {
                  if (index === order.items.length - 1) {
                    return item.name + " x " + item.quantity;
                  } else {
                    return item.name + " x " + item.quantity + " , ";
                  }
                })}

                <p className="customer-name">
                  {order.address.firstName + " " + order.address.lastName}
                </p>
                <div className="order-item-address">
                  <p>{order.address.street}</p>
                  <p>
                    {order.address.city +
                      ", " +
                      order.address.state +
                      ", " +
                      order.address.country +
                      ", " +
                      order.address.zipcode}
                  </p>
                  <p>{order.address.phone}</p>
                </div>
              </div>
              <p>Items: {order.items.length}</p>
              <p>${order.amount}</p>
              <select
                onChange={(event) => updateStatusHandler(event, order._id)}
                value={order.status}
              >
                <option value="Food Processing">Food Processing</option>
                <option value="Out for Delivery">Out for Delivery</option>
                <option value="Delivered">Delivered</option>
              </select>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Orders;
