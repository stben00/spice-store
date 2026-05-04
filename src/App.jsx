import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Sparkles, ShoppingCart, Globe, Star, Search } from "lucide-react";

export default function App() {
  const [products, setProducts] = useState([
    {
      name: "Перец чёрный молотый",
      price: "3500",
      price_wholesale: "3200",
      unit: "кг",
      package: "1 кг",
      min_qty: "1",
      category: "Специи",
      image: "https://i.ibb.co/6H8qF5T/spices.jpg",
      description: "Классический молотый перец",
    },
    {
      name: "Соевый соус 1л",
      price: "1900",
      price_wholesale: "1700",
      unit: "л",
      package: "бутылка",
      min_qty: "1",
      category: "Соусы и уксус",
      image: "https://i.ibb.co/ZK0YtHn/sauces.jpg",
      description: "Китайский соевый соус",
    },
  ]);

  const [cart, setCart] = useState([]);
  const [query, setQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("Все");

  const categories = useMemo(() => {
    const base = ["Все", "Специи", "Соусы и уксус", "Дрожжи", "Шоколад и кондитерка", "Чай и кофе"];
    const set = new Set(base.concat(products.map((p) => p.category).filter(Boolean)));
    return Array.from(set);
  }, [products]);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesCat = categoryFilter === "Все" || p.category === categoryFilter;
      const q = query.trim().toLowerCase();
      const matchesQ = !q || [p.name, p.description, p.category].some((x) => x?.toLowerCase().includes(q));
      return matchesCat && matchesQ;
    });
  }, [products, query, categoryFilter]);

  const addToCart = (item) => setCart((prev) => [...prev, item]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-100 via-orange-50 to-yellow-100 text-gray-900 font-sans">
      <header className="p-6 shadow-xl flex justify-between items-center bg-gradient-to-r from-amber-900 to-red-800 text-white sticky top-0 z-50 border-b-4 border-yellow-400">
        <h1 className="text-3xl font-extrabold tracking-widest flex items-center gap-2 drop-shadow-md">
          <Sparkles className="text-yellow-300 animate-pulse" /> Батина Специи
        </h1>
        <div className="relative">
          <ShoppingCart className="w-7 h-7 cursor-pointer hover:text-yellow-300 transition" />
          {cart.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-yellow-400 text-black text-xs px-2 py-0.5 rounded-full">
              {cart.length}
            </span>
          )}
        </div>
      </header>

      <section className="p-10 bg-gradient-to-b from-yellow-50 to-orange-100">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-extrabold mb-6 text-center text-red-800 flex items-center justify-center gap-2">
            <Globe className="w-8 h-8 text-green-600" /> Каталог
          </h2>

          <div className="flex flex-wrap gap-3 items-center justify-center mb-8">
            <div className="relative">
              <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Поиск..."
                className="pl-10 pr-3 py-2 border rounded-xl w-64"
              />
            </div>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="py-2 px-3 border rounded-xl"
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center text-gray-600 py-10">Пока нет товаров.</div>
          ) : (
            <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filtered.map((p, i) => (
                <motion.div
                  key={`${p.name}-${i}`}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white shadow-xl rounded-2xl overflow-hidden hover:shadow-2xl hover:scale-105 transition border-2 border-yellow-200"
                >
                  {p.image ? (
                    <img src={p.image} alt={p.name} className="w-full h-44 object-cover" />
                  ) : (
                    <div className="w-full h-44 bg-gray-100 flex items-center justify-center text-gray-400">Нет фото</div>
                  )}
                  <div className="p-4">
                    <h3 className="text-xl font-bold text-red-800 mb-1">{p.name}</h3>
                    <p className="text-sm text-gray-600 h-12 overflow-hidden">{p.description}</p>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="text-sm">
                        <div className="font-semibold">
                          {p.price} ₸ {p.unit && <span className="text-gray-500">/ {p.unit}</span>}
                        </div>
                        {p.price_wholesale && <div className="text-emerald-700">опт: {p.price_wholesale} ₸</div>}
                      </div>
                      <button
                        onClick={() => addToCart(p)}
                        className="bg-gradient-to-r from-red-700 to-yellow-500 text-white px-4 py-2 rounded-xl text-sm"
                      >
                        В корзину
                      </button>
                    </div>
                    <div className="text-xs text-gray-500 mt-2">
                      {p.package ? `Фасовка: ${p.package}` : ""} {p.min_qty ? `• Мин.: ${p.min_qty}` : ""}{" "}
                      {p.category ? `• ${p.category}` : ""}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      <footer className="p-8 text-center bg-gradient-to-r from-red-900 to-amber-700 text-white border-t-4 border-yellow-400">
        <p className="text-lg">© 2025 Батина Специи. Все права защищены.</p>
      </footer>
    </div>
  );
}
