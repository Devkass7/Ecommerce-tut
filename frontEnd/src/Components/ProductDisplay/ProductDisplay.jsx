import "./ProductDisplay.css"

export default function ProductDisplay(props) {
  return (
   <div className="productDisplay">
    <h1>{props.product.name}</h1>
   </div>
  )
}
