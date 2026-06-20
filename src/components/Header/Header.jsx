import { NavLink } from "react-router-dom";
import cls from "./Header.module.scss";

function Header() {
  return (
    <header className={cls.header}>
      <nav>
        <NavLink to="/">Главная</NavLink>
        <NavLink to="/about">О нас</NavLink>
        <NavLink to="/posts">Посты</NavLink>
      </nav>
    </header>
  );
}

export default Header;