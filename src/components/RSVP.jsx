import { useState } from "react";

function RSVP() {
  const [formData, setFormData] = useState({
    name: "",
    guests: "1",
    attendance: "yes",
    message: "",
  });

  const [status, setStatus] = useState("idle");

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus("sending");

    try {
      const response = await fetch("https://formspree.io/f/mykrjwqb", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Unable to send RSVP");
      }

      setStatus("success");

      setFormData({
        name: "",
        guests: "1",
        attendance: "yes",
        message: "",
      });
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <section className="rsvp-section" id="rsvp">
        <div className="rsvp-container" data-aos="fade-up">
          <div className="rsvp-success">
            <h3>🎉 Thank You!</h3>
            <p>Your RSVP has been sent successfully.</p>

            <button type="button" onClick={() => setStatus("idle")}>
              Send Another Response
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="rsvp-section" id="rsvp">
      <div className="rsvp-container" data-aos="fade-up">
        <div className="rsvp-heading">
          <p className="section-label">Kindly Respond</p>
          <h2>Will You Join Us?</h2>
          <p>Please let us know whether you will be celebrating with us.</p>
        </div>

        <form className="rsvp-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Your Name</label>

            <input
              id="name"
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="guests">Number of Guests</label>

              <select
                id="guests"
                name="guests"
                value={formData.guests}
                onChange={handleChange}
              >
                <option value="1">1 Guest</option>
                <option value="2">2 Guests</option>
                <option value="3">3 Guests</option>
                <option value="4">4 Guests</option>
                <option value="5">5 Guests</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="attendance">Attendance</label>

              <select
                id="attendance"
                name="attendance"
                value={formData.attendance}
                onChange={handleChange}
              >
                <option value="yes">Joyfully Accept</option>
                <option value="no">Unable to Attend</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="message">Message for the Couple</label>

            <textarea
              id="message"
              rows="5"
              name="message"
              placeholder="Write your wishes here..."
              value={formData.message}
              onChange={handleChange}
            />
          </div>

          {status === "error" && (
            <p className="form-error">
              Something went wrong. Please try again.
            </p>
          )}

          <button
            className="rsvp-button"
            type="submit"
            disabled={status === "sending"}
          >
            {status === "sending" ? "Sending..." : "Send RSVP"}
          </button>
        </form>
      </div>
    </section>
  );
}

export default RSVP;