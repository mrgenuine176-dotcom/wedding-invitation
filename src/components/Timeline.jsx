const events = [
  {
    time: "10:30 AM",
    title: "Guest Arrival",
    description: "Guests arrive and take their seats.",
  },
  {
    time: "11:00 AM",
    title: "Marriage Solemnisation",
    description: "The wedding ceremony begins.",
  },
  {
    time: "12:00 PM",
    title: "Photo Session",
    description: "Celebrate with the couple and capture beautiful memories.",
  },
  {
    time: "12:30 PM",
    title: "Lunch Reception",
    description: "Enjoy a delicious meal with family and friends.",
  },
];

function Timeline() {
  return (
    <section className="timeline-section" id="timeline">
      <p className="section-label">Wedding Schedule</p>

      <h2 className="timeline-title">Our Special Day</h2>

      <div className="timeline-container">
        {events.map((event, index) => (
          <div
            className="timeline-item"
            key={`${event.time}-${event.title}`}
            data-aos="fade-up"
            data-aos-delay={index * 120}
          >
            <div className="timeline-dot"></div>

            <div className="timeline-content">
              <span className="timeline-time">{event.time}</span>
              <h3>{event.title}</h3>
              <p>{event.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Timeline;