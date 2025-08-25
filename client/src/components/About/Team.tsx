import profile1 from "../../assets/AboutPage/profile1.jpg";
import profile2 from "../../assets/AboutPage/profile2.jpg";
import profile3 from "../../assets/AboutPage/profile3.jpg";

export const Team = () => {
  return (
    <>
      {" "}
      {/* Our Team */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h3 className="text-2xl font-semibold mb-8">Meet Our Team</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Team Member 1 */}
            <div className="bg-base-100 p-6 rounded-lg shadow-lg">
              <img
                src={profile1}
                alt="Team Member 1"
                className="w-full h-48 object-cover rounded-t-lg mb-4"
              />
              <h4 className="text-xl font-semibold">John Doe</h4>
              <p className="text-base-content">Lead Developer</p>
            </div>
            {/* Team Member 2 */}
            <div className="bg-base-100 p-6 rounded-lg shadow-lg">
              <img
                src={profile2}
                alt="Team Member 2"
                className="w-full h-48 object-cover rounded-t-lg mb-4"
              />
              <h4 className="text-xl font-semibold">Jane Smith</h4>
              <p className="text-base-content">Project Manager</p>
            </div>
            {/* Team Member 3 */}
            <div className="bg-base-100 p-6 rounded-lg shadow-lg">
              <img
                src={profile3}
                alt="Team Member 3"
                className="w-full h-48 object-cover rounded-t-lg mb-4"
              />
              <h4 className="text-xl font-semibold">Alice Johnson</h4>
              <p className="text-base-content">UI/UX Designer</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
