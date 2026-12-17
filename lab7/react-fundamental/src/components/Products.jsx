import { useEffect, useState } from "react";

const Products = () => {
  const [products, setProducts] = useState([]);

  const loadProducts = async () => {
    try {
      const res = await fetch("https://dummyjson.com/products");
      const data = await res.json();
      setProducts(data.products);
    } catch (error) {
      console.log("Error:", error);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-8 text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
          Total {products.length} Products Found
        </h1>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((item) => (
            <div
              key={item.id}
              className="flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-shadow duration-200 hover:shadow-md"
            >
              <div className="aspect-square w-full overflow-hidden bg-gray-100 p-4">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="h-full w-full object-contain transition-transform duration-300 hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="mb-2 flex items-start justify-between gap-2">
                  <h2 className="line-clamp-1 text-lg font-semibold text-gray-900">
                    {item.title}
                  </h2>
                  <span className="inline-flex shrink-0 items-center rounded-md bg-amber-50 px-2 py-1 text-xs font-medium text-amber-700 ring-1 ring-inset ring-amber-600/20">
                    ★ {item.rating}
                  </span>
                </div>

                <p className="mb-4 line-clamp-2 flex-1 text-sm text-gray-600">
                  {item.description}
                </p>

                <div className="mt-auto flex items-center justify-between border-t border-gray-100 pt-4">
                  <p className="text-xl font-bold text-gray-900">
                    ${item.price.toFixed(2)}
                  </p>
                  <button className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 active:bg-indigo-800">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Products; 