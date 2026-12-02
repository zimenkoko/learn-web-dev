export default function Header() {
  return (
    <header className="masthead">
    <strong className="brand">БРИТВА</strong>
    <nav className="menu" aria-label="Меню барбершопа">
      <span>Услуги</span><span>Мастера</span><span>Отзывы</span>
      <a href="#contacts">Контакты</a><a className="booking-link" href="#booking">Запись</a>
    </nav>
  </header>
  );
}
