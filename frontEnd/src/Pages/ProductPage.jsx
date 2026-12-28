import {useContext} from "react"
import {ShopContext} from "../context/shop-context"

export const ProductPage = () => {
  const {all_product} = useContext(ShopContext)
  const {productId} = useParams();
  const product = all_product.find((e) => e.id === Number(productId));
  return (
    <div>
      <Item image = {product.image} name ={product.name} new_price ={ product.new_price} old_price = {product.old_price} />
    </div>
  )
}
