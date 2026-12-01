import { Link, NavLink } from 'react-router-dom';
import './Header.css';

export default function Header() {
  return (
    <header className="header">
      <div className="container header__inner">
        <Link to="/" className="header__logo">ANASTASIA<span>.</span></Link>
        <nav className="header__nav">
          <NavLink to="/" end className="header__link">Главная</NavLink>
          <a href="#projects" className="header__link header__link--hide">Работы</a>
          <a href="#contacts" className="header__link header__link--hide">Контакты</a>
          <a href="#contacts" className="btn btn--sm">Связаться</a>
        </nav>
      </div>
    </header>
  );
}
