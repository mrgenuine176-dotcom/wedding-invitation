function Hero() {
  return (
    <main className="hero" id="hero">
      <div className="invitation-card">
        <div className="ganesha">ॐ</div>

        <p className="family-text">Together with our families</p>

        <h1 className="couple-names">
          Sakthishvaran
          <span>&</span>
          Kavi
        </h1>

        <p className="invite-text">
          We cordially invite you to join our marriage solemnisation
        </p>

        <div className="divider"></div>

        <p className="date">23 August 2026</p>
        <p className="time">11:00 AM</p>

        <button
          className="celebrate-button"
          onClick={() => alert("Welcome to our wedding invitation!")}
        >
          Celebrate With Us
        </button>
      </div>
    </main>
  );
}

export default Hero;