import { useState } from "react";
import { items } from "../data/items.js";
import ItemCard from "../components/ItemCard.jsx";

export default function ItemsList() {
  const [search, setSearch] = useState("");

  const filtered = items.filter((item) => {
    const text = search.toLowerCase().trim();
    return (
      item.name.toLowerCase().includes(text) ||
      item.category.toLowerCase().includes(text)
    );
  });

  return (
    <section>
      <h1>Players</h1>
      <input
        className="search"
        type="text"
        placeholder="Search by name or category..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <p className="count">Showing {filtered.length} of {items.length}</p>

      {filtered.length === 0 ? (
        <p className="message">No players match "{search}". Try another search.</p>
      ) : (
        <div className="grid">
          {filtered.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </section>
  );
}
