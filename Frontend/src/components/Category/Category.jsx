import React from "react";
import "./Category.css";
import { menu_list } from "../../assets/assets";
const Category = ({ category, setCategory }) => {
  return (
    <div className="category-menu" id="category">
      <h1>Explore Our Menu</h1>
      <p className="category-menu-text">
        Choose from a diverse menu. Our Mission is to satisfy your cravings and
        elevate your dining experience , one delicious meal at a time.
      </p>
      <div className="category-list">
        {menu_list.map((item, index) => (
          <div
            key={index}
            onClick={() =>
              setCategory((prev) =>
                prev === item.menu_name ? "All" : item.menu_name
              )
            }
            className="category-item"
          >
            <img
              className={category === item.menu_name ? "active" : ""}
              src={item.menu_image}
              alt=""
            />
            <p>{item.menu_name}</p>
          </div>
        ))}
      </div>
      <hr />
    </div>
  );
};

export default Category;
