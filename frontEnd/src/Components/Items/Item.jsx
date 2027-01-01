import {Link} from "react-router"
import "./Item.css"


export default function Item(props) {
  return (
    <div className="item" key={props.keyid}>
        <Link to={`/product/${props.id}`}>
            <img className="item-image" src={props.image} alt={ `Photo of ${props.name}` } />
        </Link>
        <p>{props.name}</p>
        <div className="item-prices">
            <div className="item-price-new"></div>
            GHC {props.new_price}
            <div className="item-price-old">
                GHC {props.old_price}
            </div>
        </div>
        </div>
  )
}
