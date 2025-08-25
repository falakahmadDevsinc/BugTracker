export const MissionVision = () => {
  return (
    <>
      {/* Mission & Vision */}
      <section className="py-16 bg-neutral">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-semibold mb-4 text-neutral-content">
              Our Mission
            </h3>
            <p className="text-neutral-content/70">
              To empower developers and teams by providing a seamless platform
              for bug tracking, ensuring efficient workflows and high-quality
              software.
            </p>
          </div>
          <div>
            <h3 className="text-2xl font-semibold mb-4 text-neutral-content">
              Our Vision
            </h3>
            <p className="text-neutral-content/70">
              To become the leading bug tracking solution, fostering
              collaboration and continuous improvement in software development
              processes.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};
