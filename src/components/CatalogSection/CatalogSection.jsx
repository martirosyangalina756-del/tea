import { useState } from "react";

const navList = [
  { label: "All", path: "/catalog" },
  { label: "Green Tea", path: "/" },
  { label: "Black Tea", path: "/" },
  { label: "Tea With Fruits", path: "/" },
  { label: "White Tea", path: "/" },
];

export const CatalogSection = () => {
  const [slide, setSlide] = useState();

  return (
    <section className="catalog-section">
      <div className="catalog-section__container">
        <aside className="catalog-menu">
          <h2 className="section-title">Catalog</h2>
          <nav className="catalog-navbar">
            <ul className="catalog-nav-list">
              {navList.map((item) => (
                <li className="catalog-nav-item">
                  <a className="variant" href="./catalog.html">{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
        <div className="catalog-section__content">
          <div className="catalog-big-image"></div>
          <article className="catalog-tea">
            <div className="catalog-tea__image">
              <img src="" alt="Green tea" />
            </div>
            <div className="tea__descriptions">
              <p className="catalog-tea__description"></p>
            </div>
            <a className="shop-button" href="#">
              go to shop
            </a>
          </article>
        </div>
      </div>
    </section>
  );
};
