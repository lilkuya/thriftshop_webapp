import { Link } from "react-router-dom";
import "./Products.css";

function Products({ title = "Featured Products" }) {
  const items = [
  { id: 1, name: "Blackout Hoodie", price: "$49.99", image: "/images/hoodie.jpg" },
  { id: 2, name: "Urban Cargo Pants", price: "$59.99", image: "/images/cargo.jpg" },
  { id: 3, name: "Shadow Tee", price: "$29.99", image: "/images/tee.jpg" },
  { id: 4, name: "Street Cap", price: "$19.99", image: "/images/cap.jpg" },
];

  return (
    <section className="products-section">
      <h2>{title}</h2>

      <div className="products-grid">
        {items.map(item => (
          <Link to={`/product/${item.id}`} key={item.id} className="product-card">
            <img src={item.image} alt={item.name} />
            <h3>{item.name}</h3>
            <p>{item.price}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default Products;