import { useState } from "react";
import MenuItemCard from "./MenuItemCard";

export default function CatalogSection({ items }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");

  const filtered = items.filter((item) => {
    const matchQuery = item.name.toLowerCase().includes(query.toLowerCase());
    const matchCategory = category === "all" || item.category === category;
    return matchQuery && matchCategory;
  });

  return (
    <section>
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Cari item..."
      />
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="all">Semua</option>
        <option value="Makanan">Makanan</option>
        <option value="Minuman">Minuman</option>
      </select>

      <div>
        {filtered.map((item) => (
          <MenuItemCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
