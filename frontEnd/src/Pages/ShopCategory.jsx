import React, { useContext } from "react";
import "./css/ShopCategory.css";
import dropdown_icon from "../Components/Assets/dropdown_icon.png";


import { ShopContext } from "../Context/ShopContext";
import Item from "../Components/Items/Item";

export const ShopCategory = (props) => {
  const { all_product } = useContext(ShopContext);
  return (
    <div className="shop-category">
      <img className="shop-category-banner" src={props.banner} alt="" />
      <div className="indexSort">
        <p>
          <span>Showing 1 - 12</span> out of 36 products
        </p>
        <div className="shopCategorysort">
          Sort by <img src={dropdown_icon} alt="" />
        </div>
      </div>
      <div className="caterogy-products">
         {all_product.map((el,i) => {
          if(el.category === props.category) {return (
                    <Item
                        keyid={i}
                        id ={el.id}
                      image={el.image}
                      name={el.name}
                      new_price={el.new_price}
                      old_price={el.old_price}  
                    />
                  );}else{
            return null
          }
                  
                })}
      </div>

    <div className="shopcategory-loadmore">
      Explore More
    </div>
    </div>
  );
};
