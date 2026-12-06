import { Button } from "./ui.jsx";
import { bookingUrl } from "../config/booking.js";

// Consultation CTAs point at the Cal.com booking page and open it in a new tab,
// so the site stays available behind it. Without a URL they fall back to the form.
export default function BookingButton({ children = "Book a consultation", ...props }) {
  if (!bookingUrl) {
    return (
      <Button to="/contact" {...props}>
        {children}
      </Button>
    );
  }

  return (
    <Button href={bookingUrl} target="_blank" rel="noopener noreferrer" {...props}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </Button>
  );
}
