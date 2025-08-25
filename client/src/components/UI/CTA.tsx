import { Link } from "react-router-dom";

export const CTA = () => {
  return (
    <>
      {/* CTA Section */}
      <section className="py-16 bg-primary text-primary-content text-center">
        <h2 className="text-4xl font-extrabold mb-4">Ready to Get Started?</h2>
        <p className="mb-8 max-w-xl mx-auto text-lg">
          Experience seamless bug tracking and management with our platform.
        </p>
        <Link
          to="/register"
          className="inline-block bg-base-100 text-primary font-semibold px-8 py-3 rounded-full shadow-lg hover:brightness-90 transition"
        >
          Sign Up Now
        </Link>
      </section>
    </>
  );
};
