export default function HeaderBar({ title, totalCount }) {
  return (
    <header>
      <h1>{title}</h1>
      <p>Total item: {totalCount}</p>
    </header>
  );
}
