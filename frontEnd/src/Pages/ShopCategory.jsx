import React, { useContext } from "react";
import "./css/ShopCategory.css";
import dropdown_icon from "../Components/Assets/dropdown_icon.png";
import "../Components/Items/Item";

import { ShopContext } from "../Context/ShopContext";
import Item from "../Components/Items/Item";

export const ShopCategory = (props) => {
  const { all_product } = useContext(ShopContext);
  return (
    <div className="shop-category">
      <img src={props.banner} alt="" />
      <div className="indexSort">
        <p>
          <span>Showing 1 - 12</span> out of 36 products
        </p>
        <div className="shopCategorysort">
          Sort by <img src={dropdown_icon} alt="" />
        </div>
      </div>
      <div className="caterogy-products">
        {all_product.map((product, i) => {
          if (props.category === product.category) {
            <Item
              image={collection.image}
              name={collection.name}
              new_price={collection.new_price}
              old_price={collection.old_price}
              key={i}
            />;
          }else {
            return null;
          }
        })}
      </div>
    </div>
  );
};
