import {
  CalendarPlus,
  Download,
  ExternalLink,
} from "lucide-react";

function AddToCalendar() {
  const eventTitle = "Wedding of Sakthishvaran & Kavi";
  const location =
    "SAFRA Yishun, Jasmine Room, 60 Yishun Avenue 4, Singapore 769027";

  const description =
    "Join us to celebrate the wedding of Sakthishvaran and Kavi.";

  const googleCalendarLink =
    "https://calendar.google.com/calendar/render?action=TEMPLATE" +
    `&text=${encodeURIComponent(eventTitle)}` +
    "&dates=20260823T030000Z/20260823T060000Z" +
    `&details=${encodeURIComponent(description)}` +
    `&location=${encodeURIComponent(location)}`;

  function downloadCalendarFile() {
    const calendarContent = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Sakthishvaran and Kavi Wedding//EN",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
      "BEGIN:VEVENT",
      "UID:sakthishvaran-kavi-wedding-20260823",
      "DTSTAMP:20260720T000000Z",
      "DTSTART:20260823T030000Z",
      "DTEND:20260823T060000Z",
      `SUMMARY:${eventTitle}`,
      `DESCRIPTION:${description}`,
      `LOCATION:${location}`,
      "STATUS:CONFIRMED",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const calendarBlob = new Blob([calendarContent], {
      type: "text/calendar;charset=utf-8",
    });

    const calendarUrl = URL.createObjectURL(calendarBlob);
    const downloadLink = document.createElement("a");

    downloadLink.href = calendarUrl;
    downloadLink.download = "sakthishvaran-kavi-wedding.ics";

    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);

    URL.revokeObjectURL(calendarUrl);
  }

  return (
    <section
      className="calendar-section"
      id="calendar"
      data-aos="fade-up"
    >
      <div className="calendar-card">
        <div className="calendar-icon">
          <CalendarPlus size={42} strokeWidth={1.6} />
        </div>

        <p className="section-label">Save the Date</p>

        <h2>Add Our Wedding to Your Calendar</h2>

        <p className="calendar-description">
          Sunday, 23 August 2026 at 11:00 AM
          <br />
          SAFRA Yishun — Jasmine Room
        </p>

        <div className="calendar-buttons">
          <a
            className="calendar-button calendar-google"
            href={googleCalendarLink}
            target="_blank"
            rel="noreferrer"
          >
            <ExternalLink size={18} />
            Google Calendar
          </a>

          <button
            className="calendar-button calendar-download"
            type="button"
            onClick={downloadCalendarFile}
          >
            <Download size={18} />
            Apple / Outlook
          </button>
        </div>

        <p className="calendar-note">
          Apple and Outlook users can open the downloaded calendar file.
        </p>
      </div>
    </section>
  );
}

export default AddToCalendar;