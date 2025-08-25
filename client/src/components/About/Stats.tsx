import React from "react";

export const Stats = () => {
  return (
    <>
      {" "}
      {/* Company Stats */}
      <section className="py-16 bg-neutral mb-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h3 className="text-2xl font-semibold mb-8 text-neutral-content">
            Our Achievements
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-base-100 p-6 rounded-lg shadow-lg">
              <h4 className="text-xl font-semibold">100+</h4>
              <p className="text-content/70">Projects Completed</p>
            </div>
            <div className="bg-base-100 p-6 rounded-lg shadow-lg">
              <h4 className="text-xl font-semibold">50+</h4>
              <p className="text-content/70">Clients Served</p>
            </div>
            <div className="bg-base-100 p-6 rounded-lg shadow-lg">
              <h4 className="text-xl font-semibold">5</h4>
              <p className="text-content/70">Years in Business</p>
            </div>
            <div className="bg-base-100 p-6 rounded-lg shadow-lg">
              <h4 className="text-xl font-semibold">20+</h4>
              <p className="text-content/70">Team Members</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
