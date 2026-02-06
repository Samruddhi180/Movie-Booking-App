import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function BookingForm() {
  const { state: movie } = useLocation();
  const navigate = useNavigate();

  const [seat, setSeat] = useState("");
  const [form, setForm] = useState({ name: "", email: "", mobile: "" });

  const seats = ["A1","A2","A3","B1","B2","B3"];

  const handleSubmit = e => {
    e.preventDefault();
    navigate("/confirm", {
      state: { ...form, seat, movie }
    });
  };

  return (
    <div className="container">
      <h1>🎟 Book for {movie.title}</h1>

      <div className="seats">
        {seats.map(s => (
          <button
            key={s}
            className={seat === s ? "selected" : ""}
            onClick={() => setSeat(s)}
          >
            {s}
          </button>
        ))}
      </div>
<br></br>
      <form onSubmit={handleSubmit} className="form">
        <input name="name" placeholder="Name" required
          onChange={e => setForm({...form, name: e.target.value})} /><br></br>
        <input name="email" placeholder="Email" required
          onChange={e => setForm({...form, email: e.target.value})} /><br></br>
        <input name="mobile" placeholder="Mobile" required
          onChange={e => setForm({...form, mobile: e.target.value})} /><br></br>

<br></br>
        <button disabled={!seat}>Confirm Booking</button>
      </form>
    </div>
  );
}

export default BookingForm;
