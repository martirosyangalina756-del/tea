export const SectionTop = ({title, linkText}) => {
  return (
    <>
      <h2 className="section-title">{title}</h2>
      <a className="more-link" href="#">
        <span>{linkText}</span>
        <img src="/images/Arrow 4.svg" alt="" />
      </a>
    </>
  );
};
