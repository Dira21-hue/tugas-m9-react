import HeaderBar from "./components/HeaderBar";
import CatalogSection from "./components/CatalogSection";

const INITIAL_ITEMS = [
  { id: "m-1", name: "Nasi Goreng", category: "Makanan", price: 15000 },
  { id: "m-2", name: "Es Teh Manis", category: "Minuman", price: 5000 },
];

export default function App() {
  return (
    <main>
      <HeaderBar title="Katalog Wireframe Tugas 1" totalCount={INITIAL_ITEMS.length} />
      <CatalogSection items={INITIAL_ITEMS} />
    </main>
  );
}
