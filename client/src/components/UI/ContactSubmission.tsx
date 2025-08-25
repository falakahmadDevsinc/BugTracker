import React from "react";
import { toast } from "react-toastify";
import { submitContact } from "../../api/ContactFormSubmit/contactSubmit";

export const ContactSubmission = () => {
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const formData = Object.fromEntries(new FormData(form));
    try {
      const result = await submitContact(formData);
      if (!result.success) {
        toast.error(result.message || "Failed to submit");
        return;
      }
      toast.success(result.message || "Message sent successfully!");
      form.reset();
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
  };

  return (
    <section className="py-16 bg-base-100 text-base-content">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-semibold text-center mb-12">Contact Us</h2>

        <form onSubmit={handleSubmit} className="max-w-lg mx-auto space-y-6">
          <div>
            <label htmlFor="name" className="block text-lg font-medium">
              Your Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              className="mt-2 w-full px-4 py-2 border border-gray-300 rounded-lg"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-lg font-medium">
              Your Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              className="mt-2 w-full px-4 py-2 border border-gray-300 rounded-lg"
            />
          </div>
          <div>
            <label htmlFor="message" className="block text-lg font-medium">
              Your Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={4}
              className="mt-2 w-full px-4 py-2 border border-gray-300 rounded-lg"
            ></textarea>
          </div>
          <div className="text-center">
            <button
              type="submit"
              className="bg-primary text-primary-content py-2 px-6 rounded-full text-lg font-semibold hover:cursor-pointer"
            >
              Send Message
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};
