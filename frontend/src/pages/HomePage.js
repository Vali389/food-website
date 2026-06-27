import Hero from "../components/Hero";
import ProductsShowcase from "../components/ProductsShowcase";
import AboutTeaser from "../components/AboutTeaser";

export default function HomePage() {
  return (
    <main data-testid="home-page">
      <Hero />
      <ProductsShowcase />
      <AboutTeaser />
    </main>
  );
}
