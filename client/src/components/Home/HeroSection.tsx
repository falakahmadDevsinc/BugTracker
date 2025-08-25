import React from "react";
import { Link } from "react-router-dom";
import Lottie from "lottie-react";
import BugTracker from "../../assets/BugTracker2.json";
export const HeroSection = () => {
  return (
    <>
      <div className="max-w-screen-xl mx-auto px-6 lg:px-12 py-8 lg:py-8 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div>
          <div className="inline-flex items-center space-x-3 bg-base-100 border border-base-300 rounded-full px-4 py-2 shadow-sm hover:shadow-md transition">
            <span className="bg-primary text-primary-content text-xs px-3 py-1 rounded-full">
              New
            </span>
            <span className="text-base-content text-sm">
              BugTracker 2.0 is here! Check out the latest features
            </span>
          </div>
          <h1 className="mt-6 text-4xl md:text-5xl font-extrabold text-base-content">
            We help teams{" "}
            <span className="text-primary">catch bugs faster</span>
          </h1>
          <p className="mt-6 text-lg text-base-content/70">
            Track, manage, and squash bugs with ease — so your software stays
            rock-solid and your users stay happy.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/login"
              className="px-6 py-3 bg-primary text-primary-content font-medium rounded-lg shadow hover:brightness-90 transition"
            >
              Get Started
            </Link>
            <a
              href="https://www.youtube.com/watch?v=aP7W7zNTM2I"
              target="_blank"
              className="px-6 py-3 bg-base-100 text-base-content border border-base-300 rounded-lg hover:bg-base-200 transition flex items-center"
            >
              <svg
                className="w-5 h-5 mr-2"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
              </svg>
              Watch Video
            </a>
          </div>
        </div>

        {/* Right Image / Animation */}
        <div className="relative flex-1 flex justify-center">
          <div className="absolute -top-6 -left-6 w-40 h-40 bg-primary/20 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-pulse"></div>
          <Lottie
            animationData={BugTracker}
            loop={true}
            className="w-64 sm:w-80 md:w-[450px] h-auto max-w-full"
          />
        </div>
      </div>
    </>
  );
};
