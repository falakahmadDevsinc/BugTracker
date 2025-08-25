import React from "react";

export const KeyFeatures = () => {
  return (
    <>
      {/* Key Features Section */}
      <section className="py-16 bg-base-100 text-base-content">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-extrabold text-center mb-12">
            Key Features
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-base-200 p-6 rounded-xl shadow-md hover:shadow-lg transition">
              <div className="flex items-center justify-center mb-5 text-primary">
                <svg
                  className="h-14 w-14"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Bug Tracking</h3>
              <p className="text-base-content/70">
                Efficiently track and manage bugs with real-time updates.
              </p>
            </div>
            <div className="bg-base-200 p-6 rounded-xl shadow-md hover:shadow-lg transition">
              <div className="flex items-center justify-center mb-5 text-primary">
                <svg
                  className="h-14 w-14"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Real-time Alerts</h3>
              <p className="text-base-content/70">
                Stay updated with instant notifications on bug status.
              </p>
            </div>
            <div className="bg-base-200 p-6 rounded-xl shadow-md hover:shadow-lg transition">
              <div className="flex items-center justify-center mb-5 text-primary">
                <svg
                  className="h-14 w-14"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 10h18M3 14h18"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">
                Comprehensive Reports
              </h3>
              <p className="text-base-content/70">
                Generate detailed bug reports for better analysis.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
