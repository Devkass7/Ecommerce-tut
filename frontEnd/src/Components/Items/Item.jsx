
import "./Item.css"
export default function Item(props) {
  return (
    <div className="item" key={props.key}>
        <img src={props.image} alt= {`Photo of ${props.image}`} />
        <p>{props.name}</p>
        <div className="item-prices">
            <div className="item-price-new"></div>
            {props.new_price}
            <div className="item-price-old">
                {props.old_price}
            </div>
        </div>
        </div>
  )
}
