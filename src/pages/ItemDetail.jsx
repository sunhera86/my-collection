import { useParams, Link } from "react-router-dom";
import { items } from "../data/items.js";

export default function ItemDetail() {
  const { id } = useParams();
  const item = items.find((i) => i.id === Number(id));

  // bad id, e.g. /items/999 or /items/abc
  if (!item) {
    return (
      <section>
        <h1>Player not found</h1>
        <p className="message">There is no player with id "{id}".</p>
        <Link className="btn" to="/items">&larr; Back to the list</Link>
      </section>
    );
  }

  return (
    <section className="detail">
      <h1>{item.name}</h1>
      <ul className="fields">
        <li><strong>ID:</strong> {item.id}</li>
        <li><strong>Name:</strong> {item.name}</li>
        <li><strong>Category:</strong> {item.category}</li>
        <li><strong>Born:</strong> {item.born}</li>
        <li><strong>Style:</strong> {item.style}</li>
      </ul>
      <Link className="btn" to="/items">&larr; Back to the list</Link>
    </section>
  );
}
