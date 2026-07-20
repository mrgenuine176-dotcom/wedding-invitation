import { Heart, Share2 } from "lucide-react";

function Footer() {
  const whatsappMessage = encodeURIComponent(
    "You are invited to the wedding of Sakthishvaran and Kavi on 23 August 2026 at Yishun Safra, Singapore."
  );

  const whatsappLink = `https://wa.me/?text=${whatsappMessage}`;

  return (
    <footer className="footer-section">
      <div className="footer-content">
        <div className="footer-symbol">ॐ</div>

        <p className="footer-small-text">
          With the blessings of our families
        </p>

        <h2>
          Sakthishvaran <span>&</span> Kavi
        </h2>

        <p className="footer-date">23 August 2026</p>

        <p className="footer-message">
          Your presence will make our celebration truly special.
        </p>

        <a
          className="whatsapp-button"
          href={whatsappLink}
          target="_blank"
          rel="noreferrer"
        >
          <Share2 size={18} />
          Share on WhatsApp
        </a>

        <div className="footer-divider"></div>

        <p className="footer-copyright">
          Made with <Heart size={14} fill="currentColor" /> for our special day
        </p>
      </div>
    </footer>
  );
}

export default Footer;