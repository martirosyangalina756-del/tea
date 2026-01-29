export const Section = ({ children, className }) => {
  console.log(className);
  return (
    <section className={className}>
      <div className={`${className}__container section-container`}>
        {children}
      </div>
    </section>
  );
};
