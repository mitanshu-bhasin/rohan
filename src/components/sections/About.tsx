import { motion } from "framer-motion";
import { services } from "../../constants";
import { fadeIn, textVariant } from "../../utils/motion";
import SectionWrapper from "../../hoc/SectionWrapper";

interface ServiceCardProps {
  index: number;
  title: string;
  icon: string;
}

import { Brain, Box, Cpu, Layers } from "lucide-react";

const ServiceCard = ({ index, title }: ServiceCardProps) => {
  const Icon = [Brain, Box, Cpu, Layers][index % 4];

  return (
    <motion.div
      variants={fadeIn("up", "spring", index * 0.1, 0.75)}
      className="w-full glassmorphism p-8 flex flex-col items-center justify-center gap-4 text-center cursor-default group hover:border-white/20 transition-all"
    >
      <div className="w-16 h-16 rounded-2xl border border-white/5 bg-white/5 flex items-center justify-center group-hover:border-white/20 group-hover:bg-white/10 transition-all duration-500">
        <Icon className="text-white w-8 h-8 opacity-50 group-hover:opacity-100 transition-opacity" />
      </div>
      <h3 className="text-white text-[20px] font-bold tracking-tight">
        {title}
      </h3>
    </motion.div>
  );
};

const About = () => {
  return (
    <>
      <motion.div variants={textVariant(0.1)} className="text-center md:text-left">
        <p className="text-[12px] text-secondary uppercase tracking-[0.3em] font-semibold">Discovery</p>
        <h2 className="text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px] tracking-tighter">Mission Statement.</h2>
      </motion.div>

      <motion.p
        variants={fadeIn("", "", 0.2, 1)}
        className="mt-6 text-secondary text-[18px] max-w-3xl leading-[1.6] mx-auto md:mx-0"
      >
        I bridge the gap between complex AI logic and intuitive human experience. 
        Specializing in high-performance web systems, I build digital ecosystems 
        that are as robust as they are beautiful.
      </motion.p>

      <div className="mt-20 bento-grid">
        {services.map((service, index) => (
          <ServiceCard key={service.title} index={index} {...service} />
        ))}
      </div>
    </>
  );
};

const WrappedAbout = SectionWrapper(About, "about");
export default WrappedAbout;
