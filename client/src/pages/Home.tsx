import { HeroSection } from "../components/Home/HeroSection";
import { FeaturedLogos } from "../components/Home/FeaturedLogos";
import { KeyFeatures } from "../components/Home/KeyFeatures";
import { HowItWorks } from "../components/Home/HowItWorks";
import { ContactSubmission } from "../components/UI/ContactSubmission";
import { CTA } from "../components/UI/CTA";

const Home = () => {
  return (
    <div>
      <HeroSection />
      <FeaturedLogos />
      <KeyFeatures />
      <HowItWorks />
      <CTA />
      <section className="py-12">
        <ContactSubmission />
      </section>
    </div>
  );
};

export default Home;
