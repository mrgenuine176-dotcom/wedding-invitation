import {
  CalendarDays,
  Clock3,
  MapPin,
  Navigation,
} from "lucide-react";

function WeddingDetails() {
  const mapLink =
    "https://www.google.com/maps/search/?api=1&query=Yishun+Safra+60+Yishun+Avenue+4+Singapore+769027";

  return (
    <section className="details-section" id="details">
      <p className="section-label">Wedding Details</p>

      <h2 className="details-title">Join Us for Our Special Day</h2>

      <div className="details-grid">
        <article className="detail-card" data-aos="zoom-in">
          <div className="detail-icon">
            <CalendarDays size={40} strokeWidth={1.7} />
          </div>

          <h3>Date</h3>
          <p>Sunday</p>
          <strong>23 August 2026</strong>
        </article>

        <article
          className="detail-card"
          data-aos="zoom-in"
          data-aos-delay="120"
        >
          <div className="detail-icon">
            <Clock3 size={40} strokeWidth={1.7} />
          </div>

          <h3>Time</h3>
          <p>Ceremony begins at</p>
          <strong>11:00 AM</strong>
        </article>

        <article
          className="detail-card"
          data-aos="zoom-in"
          data-aos-delay="240"
        >
          <div className="detail-icon">
            <MapPin size={40} strokeWidth={1.7} />
          </div>

          <h3>Venue</h3>
          <p>Yishun Safra</p>
          <strong>Jasmine Room</strong>
        </article>
      </div>

      <div className="venue-layout">
        <div className="address-card" data-aos="fade-right">
          <div className="address-icon">
            <MapPin size={38} strokeWidth={1.6} />
          </div>

          <p className="address-label">Venue Address</p>

          <h3>Yishun Safra — Jasmine Room</h3>

          <p>
            60 Yishun Avenue 4
            <br />
            Singapore 769027
          </p>

          <a
            className="directions-button"
            href={mapLink}
            target="_blank"
            rel="noreferrer"
          >
            <Navigation size={18} />
            Get Directions
          </a>
        </div>

        <div className="map-card" data-aos="fade-left">
          <iframe
            title="Wedding venue map"
            src="https://www.google.com/maps?q=SAFRA+Yishun+Singapore&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}

export default WeddingDetails;