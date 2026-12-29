import {useContext} from "react"
import { useParams } from "react-router"
import {ShopContext} from "../Context/ShopContext"
import Breadcrums from "../Components/Breadcrums/Breadcrums";

export const ProductPage = () => {
  const {all_product} = useContext(ShopContext)
  const {productId} = useParams();
  const product = all_product.find((e) => e.id === Number(productId));
  console.log(product)
  return (
    <div>
      <Breadcrums  product={product}/>
    </div>
  )
}
