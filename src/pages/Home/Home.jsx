import { useState } from "react";
import { CatalogSection } from "../../components/CatalogSection/CatalogSection";
import { Section } from "../../components/Section/Section";
import { SectionTop } from "../../components/SectionTop/SectionTop";
import "./Home.css";
export const Home = ({ bestsellersList }) => {
  const [slide, setSlide] = useState()
  return (
    <>
      <section className="general-section">
        <div className="general-section__container">
          <div className="general-section__content">
            <h1 className="page-title">Find your match</h1>
            <div className="content-action">
              <p>with Tea for two</p>
              <a className="more-link" href="#">
                shop
                <img src="/images/Arrow 3.png" alt="" />
              </a>
            </div>
          </div>
        </div>
      </section>
      <Section className="bestsellers-section">
        <SectionTop title="bestsellers" linkText="show more" />
        <div className="section-content bestsellers-section__content teas">
          {bestsellersList.map((item) => (
            <article className="tea-item" key={item.id}>
              <div className="tea-item__image">
                <img src={item.image} alt={item.label} />
              </div>
              <div className="tea-item__content">
                <h3 className="tea-item__title">{item.label}</h3>
                <strong className="tea-item__price">{item.price} EUR</strong>
                <button className="shop-button">SHOP NOW</button>
              </div>
            </article>
          ))}
        </div>
      </Section>
      <CatalogSection />
    </>
  );
};
