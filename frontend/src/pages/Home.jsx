import Hero from "../components/Hero"
import Products from "../components/Products"

export default function Home() {
  return (
    <div style={{
      backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url("/images/background.jpg")',
      backgroundSize: 'cover',
      backgroundPosition: 'below',
      backgroundAttachment: 'fixed',
      minHeight: '100vh'
    }}>
      <Hero />
      <Products />
    </div>
  )
}