import React from "react";

export const HowItWorks = () => {
  return (
    <>
      {/* How It Works Section */}
      <section className="py-16 bg-base-100 text-base-content">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-extrabold text-center mb-12">
            How It Works
          </h2>
          <div className="flex flex-col sm:flex-row justify-center items-center sm:space-x-12 space-y-12 sm:space-y-0">
            <div className="text-center max-w-xs">
              <div className="mx-auto mb-5 h-14 w-14 rounded-full bg-primary text-primary-content flex items-center justify-center text-2xl font-bold">
                1
              </div>
              <h3 className="text-lg font-semibold mb-2">Report a Bug</h3>
              <p className="text-base-content/70">
                Submit detailed bug reports easily via our intuitive form.
              </p>
            </div>
            <div className="text-center max-w-xs">
              <div className="mx-auto mb-5 h-14 w-14 rounded-full bg-primary text-primary-content flex items-center justify-center text-2xl font-bold">
                2
              </div>
              <h3 className="text-lg font-semibold mb-2">Track Progress</h3>
              <p className="text-base-content/70">
                Monitor bug status and updates in real time.
              </p>
            </div>
            <div className="text-center max-w-xs">
              <div className="mx-auto mb-5 h-14 w-14 rounded-full bg-primary text-primary-content flex items-center justify-center text-2xl font-bold">
                3
              </div>
              <h3 className="text-lg font-semibold mb-2">Fix & Deploy</h3>
              <p className="text-base-content/70">
                Resolve bugs promptly and deploy fixes seamlessly.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
