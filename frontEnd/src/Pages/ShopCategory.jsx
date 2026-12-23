import React, { useContext } from 'react'
import "./css/ShopCategory.css"
import dropdown_icon  from "../Components/Assets/dropdown_icon.png"

import { ShopContext } from '../Context/ShopContext';


export const ShopCategory = (props) => {
  const {all_product} = useContext(ShopContext)
  return (
    <div className='shop-category'>
      <img src={props.banner} alt="" />
      <div className="indexSort"><p><span>
        Showing 1 - 12</span> out of 36 products</p>
        <div className="shopCategorysort">
          Sort by <img src={dropdown_icon} alt="" /></div>
          </div>
          <div className="caterogy-products">
            {all_product.map((product,i) => {

            })}
          </div>
    </div>
  )
}
