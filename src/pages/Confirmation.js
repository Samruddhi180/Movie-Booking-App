import { useLocation } from "react-router-dom";

function Confirmation() {
  const { state } = useLocation();
  const bookingId = "MB" + Math.floor(Math.random() * 100000);

  return (
    <div className="confirm">
      <h1>✅ Booking Confirmed</h1>

      <p><b>Booking ID:</b> {bookingId}</p>
      <p><b>Movie:</b> {state.movie.title}</p>
      <p><b>Seat:</b> {state.seat}</p>

      <hr />

      <p><b>Name:</b> {state.name}</p>
      <p><b>Email:</b> {state.email}</p>
      <p><b>Mobile:</b> {state.mobile}</p>
    </div>
  );
}

export default Confirmation;
