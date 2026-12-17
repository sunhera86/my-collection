import { Link } from "react-router-dom";
import { items } from "../data/items.js";

export default function Home() {
  return (
    <section>
      <h1>Welcome to My Collection</h1>
      <p>A small collection of my favourite Bangladeshi cricket players.</p>
      {/* count comes from the data, not typed by hand */}
      <p className="count-big">I have {items.length} players in my collection.</p>
      <Link className="btn" to="/items">Browse the list</Link>
    </section>
  );
}
