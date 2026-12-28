import "./Breadcrums.css"
import arrow_icon from "../Assets/arrow.png"

export default function Breadcrums(props) {
    const product = props
    const 
  return (
    <div className="breadcrum">
        Home <img src={arrow_icon} alt="arrow" />Shop <img src ={arrow_icon} alt="arrow"/> {product.category}
    </div>
  )
}
