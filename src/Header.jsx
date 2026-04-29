import './Header.css';

function Header() {
  return (
    <header className="header">
      <p className="header__label">
        <span className="header__label-line" />
        ACADEMIC TERMINAL V2.0
      </p>
      <h1 className="header__title">
        STUDENT <span className="header__title-accent">SCOREBOARD</span>
      </h1>
      <div className="header__divider" />
    </header>
  );
}

export default Header;
