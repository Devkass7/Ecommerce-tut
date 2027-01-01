import "./Popular.css";
import data_product from "../Assets/data";
import Item from "../Items/Item";

export const Popular = () => {
  return (
    <div className="popular">
      <h1>POPULAR IN WOMEN</h1>
      <hr />
      <div className="popular-item">
        {data_product.map((el,i) => {
          return (
            <Item
                keyid={i}
                id ={el.id}
              image={el.image}
              name={el.name}
              new_price={el.new_price}
              old_price={el.old_price}
            />
          );
        })}
      </div>
    </div>
  );
};
