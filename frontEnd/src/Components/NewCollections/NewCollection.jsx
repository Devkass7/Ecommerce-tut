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
              return <Item />
            })}
        </div>
    </div>
  )
}
