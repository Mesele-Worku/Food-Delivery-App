import React, { useState } from "react";
import axios from "axios";
import "./List.css";
import { useEffect } from "react";
import { toast } from "react-toastify";
const List = ({path}) => {
  const [list, setList] = useState([]);
  
  const fetchList = async () => {
    const response = await axios.get(`${path}/api/food/list`);
    if (response.data.success) {
      setList(response.data.data);
    } else {
      toast.error(response.data.message);
    }
  };

  const removeFood = async (foodId) => {
    const response = await axios.post(`${path}/api/food/remove`, {
      id: foodId,
    });
    if (response.data.success) {
      fetchList();
      toast.success(response.data.message);
    } else {
      toast.error(response.data.message);
    }
  };
  useEffect(() => {
    fetchList();
  }, []);
  return (
    <div className="list">
      <p className="title">All Product List</p>
      <div className="table-format table-title">
        <b>Image</b>
        <b>Name</b>
        <b>Description</b>
        <b>Category</b>
        <b>Price</b>
        <b>Action</b>
      </div>

      {list.map((item, index) => {
        return (
          <div key={index} className="table-format">
            <img src={`${path}/images/${item.image}`} alt="" />
            <p>{item.name}</p>
            <p id="description">{item.description}</p>
            <p>{item.category}</p>
            <p>${item.price}</p>
            <p className="close-icon" onClick={() => removeFood(item._id)}>
              X
            </p>
          </div>
        );
      })}
    </div>
  );
};

export default List;
