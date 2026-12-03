import { Routes, Route, Link } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import AboutUs from './components/AboutUs.jsx'
import ProductList from './components/ProductList.jsx'
import CartItem from './components/CartItem.jsx'

function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-overlay">
          <div className="hero-content">
            <p className="eyebrow hero-eyebrow">Paradise Nursery</p>
            <h1>Bring nature<br />into your home.</h1>
            <p>Thoughtfully chosen houseplants to make your everyday spaces feel alive.</p>
            <Link className="button hero-button" to="/plants">Get Started <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>
      <AboutUs />
      <section className="home-cta">
        <p className="eyebrow">Make room for green</p>
        <h2>Your next favourite plant is waiting.</h2>
        <Link className="button" to="/plants">Explore Plants</Link>
      </section>
    </main>
  )
}

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/plants" element={<ProductList />} />
        <Route path="/cart" element={<CartItem />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <footer className="site-footer">
        <span>✿ Paradise Nursery</span>
        <span>Bring nature home.</span>
      </footer>
    </div>
  )
}
