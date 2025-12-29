import Hero from "@/components/Hero";
import CategoryGrid from "@/components/CategoryGrid";
import ProductCard from "@/components/ProductCard";
import styles from "../page.module.css";

// Mock Data
const FEATURED_PRODUCTS = [
  {
    id: 1,
    title: "Classic Denim Jacket",
    price: 89.99,
    oldPrice: 120.00,
    category: "Women",
    image: "https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "Striped Cotton Shirt",
    price: 45.50,
    category: "Men",
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "Leather Shoulder Bag",
    price: 159.00,
    oldPrice: 199.00,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: 4,
    title: "Summer Floral Dress",
    price: 69.99,
    category: "Women",
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=1000&auto=format&fit=crop",
  },
];

export default function Home() {
  return (
    <div className={styles.page}>
      <Hero />

      <CategoryGrid />

      <section className="container section">
        <div className={styles.center}>
          <h2 className={styles.sectionTitle}>Best Seller</h2>
        </div>
        <div className={styles.grid}>
          {FEATURED_PRODUCTS.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </section>
    </div>
  );
}
