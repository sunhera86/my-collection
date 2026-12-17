import { Link } from "react-router-dom";

// Receives ONE item as a prop
export default function ItemCard({ item }) {
  return (
    <article className="card">
      <span className="badge">{item.category}</span>
      <h3>{item.name}</h3>
      <p>Born: {item.born}</p>
      <Link className="btn" to={`/items/${item.id}`}>View details</Link>
    </article>
  );
}
