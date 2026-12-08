import {useState} from "react";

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
    return <div>Products</div>;
};

export default Products;