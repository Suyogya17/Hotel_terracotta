import { useState } from "react";
import emailjs from "@emailjs/browser";

export default function Contact() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      await emailjs.send(
        "service_jxgs3gi",
        "template_l77dmk3",
        {
          name: formData.name,
          email: formData.email,
          message: formData.message,
        },
        "QlTjZ_54pkTIu7iC-"
      );

      setSubmitted(true);
      setFormData({
        name: "",
        email: "",
        message: "",
      });

    } catch (err) {
      setError("There was an error submitting your message.");
    }

    setIsSubmitting(false);
  };

  return (
    <div className="bg-gray-900 text-white min-h-screen py-16 px-6 md:px-20">

      <section id="contact">

        <div className="max-w-4xl mx-auto text-center">

          <h2 className="text-4xl font-bold mb-6">
            <span className="text-orange-400">Get in</span> Touch
          </h2>

          <p className="text-gray-400 mb-12 max-w-2xl mx-auto">
            Have questions about your stay at Hotel Terracotta?
            Send us a message and we'll get back to you shortly.
          </p>

        </div>

        <form
          onSubmit={handleSubmit}
          className="max-w-3xl mx-auto bg-gray-800 p-10 rounded-2xl shadow-lg space-y-6"
        >

          <div>
            <label className="block mb-2 font-medium">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your Name"
              className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 focus:ring-2 focus:ring-orange-400 outline-none"
              required
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 focus:ring-2 focus:ring-orange-400 outline-none"
              required
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">Message</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Your message..."
              className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 h-32 focus:ring-2 focus:ring-orange-400 outline-none"
              required
            />
          </div>

          {error && (
            <p className="text-red-400 text-sm">{error}</p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-orange-500 hover:bg-orange-600 transition font-semibold py-3 rounded-lg disabled:opacity-50"
          >
            {isSubmitting ? "Sending..." : "Send Message"}
          </button>

          {submitted && (
            <p className="text-green-400 text-center mt-4">
              Message sent successfully!
            </p>
          )}

        </form>

      </section>

    </div>
  );
}