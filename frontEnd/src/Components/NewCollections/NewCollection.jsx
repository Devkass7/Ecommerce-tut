import "./NewCollection.css"
import new_collectioons from "../Assets/new_collections"
import Item from "../Items/Item"


export default function NewCollection() {
  return (
    <div className="new-collection">
        <h1>NEW COLLECTIONS</h1>
        <hr />
        <div className="collections">
            {new_collectioons.map((collection, i) => {
              return <Item image = {collection.image} name ={collection.name} new_price ={ collection.new_price} old_price = {collection.old_price}
              keyid={i} id={collection.id} />
            })}
        </div>
    </div>
  )
}
