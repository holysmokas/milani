import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Editorial from './components/Editorial.jsx'
import CategoryTrio from './components/CategoryTrio.jsx'
import ProductGrid from './components/ProductGrid.jsx'
import Ethos from './components/Ethos.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Editorial />
        <CategoryTrio />
        <ProductGrid />
        <Ethos />
      </main>
      <Footer />
    </>
  )
}
