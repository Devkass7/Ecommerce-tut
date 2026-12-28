import "./Breadcrums.css"
import arrow_icon from "../Assets/breadcrum_arrow.png"

export default function Breadcrums(props) {
    const product = props
    
  return (
    <div className="breadcrum">
        Home <img src={arrow_icon} alt="arrow" />Shop <img src ={arrow_icon} alt="arrow"/> {product.category} <img src ={arrow_icon} alt="arrow"/> {product.name}
    </div>
  )
}
