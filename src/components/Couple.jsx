function Couple() {
  return (
    <section className="couple-section" id="couple">
      <p className="section-label">The Bride & Groom</p>

      <div className="couple-wrapper">
        <div className="person-card" data-aos="fade-right">
          <p className="role">Groom</p>
          <h2>Sakthishvaran</h2>
          <p>Son of Indrajit and Sembagavalli</p>
        </div>

        <div className="couple-and" data-aos="zoom-in">
          &
        </div>

        <div className="person-card" data-aos="fade-left">
          <p className="role">Bride</p>
          <h2>Kavi</h2>
          <p>Daughter of Nagaraj and Geetha</p>
        </div>
      </div>
    </section>
  );
}

export default Couple;