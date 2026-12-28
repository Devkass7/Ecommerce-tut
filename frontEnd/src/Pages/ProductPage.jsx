import {useContext} from "react"
import {ShopContext} from "../context/shop-context"
import Breadcrums from "../Components/Breadcrums/Breadcrums";

export const ProductPage = () => {
  const {all_product} = useContext(ShopContext)
  const {productId} = useParams();
  const product = all_product.find((e) => e.id === Number(productId));
  return (
    <div>
      <Breadcrums  product={product}/>
    </div>
  )
}
