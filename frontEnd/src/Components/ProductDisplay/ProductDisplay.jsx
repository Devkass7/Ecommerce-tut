import "./ProductDisplay.css";
import star_icon from "../Assets/star_icon.png";
import star_dull_icon from "../Assets/star_dull_icon.png";

export default function ProductDisplay(props) {
  const product  = props.product;
  return (
    <div className="productDisplay">
      <div className="productDisplay-right">
        <div className="productdisplay-img-list">
          <img src={product.image} alt="" />
          <img src={product.image} alt="" />
          <img src={product.image} alt="" />
        </div>
        <div className="productdisplay-img">
          <img className="productdisplay-img-main" src={product.image} alt="" />
        </div>
      </div>
      <div className="productDisplay-left">
        <h1 className="productDisplay-title">{product.name}</h1>
        <div className="productDisplay-right-star">
          <img src={star_icon} alt="" />
          <img src={star_icon} alt="" />
          <img src={star_icon} alt="" />
          <img src={star_icon} alt="" />
          <img src={star_dull_icon} alt="" />
        </div>
        <p className="productDisplay-price">Price: ${product.price}</p>
        <p className="productDisplay-description">{product.description}</p>
      </div>
    </div>
  );
}
