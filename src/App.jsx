import { useEffect, useState } from "react";
import ProductsList from "./components/ProductsList";
import SearchBar from "./components/SearchBar";
import CategoryFilter from "./components/CategoryFilter";
import "./index.css";

function App() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  const [sort, setSort] = useState("");

  const [limit, setLimit] = useState(12);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [search, category]);

  const fetchCategories = async () => {
    try {
      const res = await fetch(
        "https://dummyjson.com/products/categories"
      );

      const data = await res.json();

      const categoryNames = data.map((cat) =>
        typeof cat === "string" ? cat : cat.slug
      );

      setCategories(categoryNames);
    } catch {
      console.log("Błąd pobierania kategorii");
    }
  };

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");

      let url = "https://dummyjson.com/products";

      if (search) {
        url = `https://dummyjson.com/products/search?q=${search}`;
      }

      if (category) {
        url = `https://dummyjson.com/products/category/${category}`;
      }

      const res = await fetch(url);

      if (!res.ok) {
        throw new Error("Błąd pobierania danych");
      }

      const data = await res.json();

      setProducts(data.products);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  let displayedProducts = [...products];

  if (sort === "priceAsc") {
    displayedProducts.sort((a, b) => a.price - b.price);
  }

  if (sort === "priceDesc") {
    displayedProducts.sort((a, b) => b.price - a.price);
  }

  displayedProducts = displayedProducts.slice(0, limit);

  return (
    <div className="container">
      <h1>Sklep React API</h1>

      <SearchBar search={search} setSearch={setSearch} />

      <CategoryFilter
        categories={categories}
        category={category}
        setCategory={setCategory}
      />

      <div className="controls">
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="">Sortowanie</option>
          <option value="priceAsc">
            Cena rosnąco
          </option>
          <option value="priceDesc">
            Cena malejąco
          </option>
        </select>

        <select
          value={limit}
          onChange={(e) =>
            setLimit(Number(e.target.value))
          }
        >
          <option value="6">6</option>
          <option value="12">12</option>
          <option value="24">24</option>
          <option value="50">50</option>
        </select>
      </div>

      {loading && <p>Ładowanie...</p>}

      {error && <p className="error">{error}</p>}

      {!loading && !error && (
        <ProductsList products={displayedProducts} />
      )}
    </div>
  );
}

export default App;