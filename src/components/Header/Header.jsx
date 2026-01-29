import "./Header.css";

const navList = [
  { label: "New", path: "/" },
  { label: "Shop", path: "/" },
  { label: "logo", image: "/images/logo.svg", path: "/" },
  { label: "About us", path: "/" },
  { label: "Contacts", path: "/" },
];

export const Header = () => {
  return (
    <header className="header">
      <div className="header__container">
        <button className="search-image">
          <img src="/images/search.png" alt="search image" />
        </button>
        <nav className="navbar">
          <ul className="nav-list">
            {navList.map((item) => (
              <li className={`nav-item${item.image ? ' logo' : ''}`} key={item.label}>
                {item.image ? (
                  <a className="nav-link " href={item.path}>
                    <img src={item.image} alt={item.label} />
                  </a>
                ) : (
                  <a className="nav-link" href={item.path}>{item.label}</a>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <button className="basket-button">
          <img src="/images/basket.png" alt="basket image" />
        </button>
      </div>
    </header>
  );
};
