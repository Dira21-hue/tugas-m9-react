export default function MenuItemCard({ item }) {
  return (
    <article>
      <h3>{item.name}</h3>
      <p>{item.category}</p>
      <strong>Rp {Number(item.price).toLocaleString("id-ID")}</strong>
    </article>
  );
}
