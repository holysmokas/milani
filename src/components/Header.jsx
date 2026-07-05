import './Header.css'

export default function Header() {
  return (
    <header className="site-header">
      <nav className="nav-left">
        <a href="#" className="navlink">Women</a>
        <a href="#" className="navlink">Men</a>
        <a href="#" className="navlink">Collections</a>
      </nav>
      <a href="#" className="brandmark">MILANI</a>
      <nav className="nav-right">
        <a href="#" className="navlink">Search</a>
        <a href="#" className="navlink">Account</a>
        <a href="#" className="navlink">Bag&nbsp;(0)</a>
      </nav>
    </header>
  )
}
