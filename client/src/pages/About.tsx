import React from "react";
import { HeroSection } from "../components/About/HeroSection";
import { MissionVision } from "../components/About/MissionVision";
import { Team } from "../components/About/Team";
import { Stats } from "../components/About/Stats";
import { CTA } from "../components/UI/CTA";

const About = () => {
  return (
    <div>
      <HeroSection />
      <MissionVision />
      <Team />
      <Stats />
      <CTA />
    </div>
  );
};

export default About;
