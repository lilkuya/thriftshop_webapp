import { useNavigate } from "react-router-dom"
import "./Hero.css"

function Hero() {
  const navigate = useNavigate()

  return (
    <section className="hero">
      <div className="hero-content">
        <h1>NEW STREET<br />COLLECTION</h1>
        <p>Elevate your style with our latest drops — crafted for the underground.</p>
        <button className="cta-btn" onClick={() => navigate('/shop')}>Shop Now</button>
      </div>
    </section>
  )
}

export default Hero