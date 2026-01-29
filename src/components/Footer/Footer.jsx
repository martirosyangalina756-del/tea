import "./Footer.css";

const footerList = [
  {
    title: "New",
    nestedItems: [
      {
        label: "Pu Erh",
        path: "/",
      },
      {
        label: "White",
        path: "/",
      },
    ],
  },
  {
    title: "Shop",
    nestedItems: [
      {
        label: "Black",
        path: "/",
      },
      {
        label: "Green",
        path: "/",
      },
    ],
  },
  {
    title: "About Us",
    nestedItems: [
      {
        label: "Tea History",
        path: "/",
      },
    ],
  },
  {
    title: "Interesting",
    nestedItems: [
      {
        label: "Articles",
        path: "/",
      },
    ],
  },
  {
    title: "Contact",
    nestedItems: [
      {
        label: "Follow",
        path: "/",
      },
      {
        label: "Instagram",
        path: "/",
      },
    ],
  },
];

export const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__container">
        <h2 className="footer-title">stay in touch</h2>
        <form action="#" className="form">
          <input className="input" type="email" placeholder="" />
          <label className="placeholder" htmlFor="">
            Email
          </label>
          <button className="form-btn">Send</button>
        </form>
        <nav className="footer__nav">
          {footerList.map((item) => (
            <div className="footer__list-block" key={item.title}>
              <h3 className="footer__list-title">{item.title}</h3>
              <ul className="footer__list">
                {item.nestedItems.map((nested) => (
                  <li className="footer__list-item" key={nested.label}>
                    <a className="footer__link" href={nested.path}>
                      {nested.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
    </footer>
  );
};
