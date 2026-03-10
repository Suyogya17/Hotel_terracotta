import { useState } from "react";
import emailjs from "@emailjs/browser";

export default function BookingForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    guests: "1 Guest",
    checkin: "",
    checkout: "",
    room: "Deluxe Room",
    message: "",
  });
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setError("");
    setSuccess(false);

    try {
      await emailjs.send(
        "service_jxgs3gi", // Your Service ID
        "template_adz2god", // Your Template ID
        formData,           // Data object
        "QlTjZ_54pkTIu7iC-" // Your Public Key
      );
      setSuccess(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        guests: "1 Guest",
        checkin: "",
        checkout: "",
        room: "Deluxe Room",
        message: "",  
      });
    } catch {
      setError("Failed to send booking request. Check template variables.");
    } finally {
      setSending(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white/90 backdrop-blur-md rounded-2xl shadow-xl p-10 grid gap-6 md:grid-cols-2 max-w-6xl mx-auto"
    >
      <input name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} required />
      <input name="email" type="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
      <input name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange} />
      <select name="guests" value={formData.guests} onChange={handleChange}>
        <option>1 Guest</option>
        <option>2 Guests</option>
        <option>3 Guests</option>
        <option>4 Guests</option>
      </select>
      <input name="checkin" type="date" value={formData.checkin} onChange={handleChange} required />
      <input name="checkout" type="date" value={formData.checkout} onChange={handleChange} required />
      <select name="room" value={formData.room} onChange={handleChange}>
        <option>Deluxe Room</option>
        <option>Family Suite</option>
        <option>Luxury Suite</option>
      </select>
      <textarea name="message" placeholder="Special Requests" value={formData.message} onChange={handleChange} />
      {error && <p className="text-red-500 md:col-span-2">{error}</p>}
      <button type="submit" disabled={sending} className="bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-lg md:col-span-2">
        {sending ? "Sending..." : "Book Now"}
      </button>
      {success && <p className="text-green-600 md:col-span-2">Booking request sent successfully!</p>}
    </form>
  );
}