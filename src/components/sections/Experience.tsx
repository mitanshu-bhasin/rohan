import { motion } from "framer-motion";
import { experiences } from "../../constants";
import SectionWrapper from "../../hoc/SectionWrapper";
import { textVariant, fadeIn } from "../../utils/motion";

interface Experience {
  title: string;
  company_name: string;
  icon: string;
  iconBg: string;
  date: string;
  points: string[];
}

const ExperienceCard = ({ experience, index }: { experience: Experience; index: number }) => {
  return (
    <motion.div
      variants={fadeIn("up", "spring", index * 0.1, 0.75)}
      className="relative pl-8 md:pl-0"
    >
      <div className="md:grid md:grid-cols-2 md:gap-8 items-start mb-12">
        {/* Date for desktop - Left Column */}
        <div className={`hidden md:block text-right ${index % 2 === 0 ? "md:order-1" : "md:order-2"}`}>
          <p className="text-secondary font-bold text-[18px] uppercase tracking-widest">{experience.date}</p>
        </div>

        {/* Content - Right/Left Column based on index */}
        <div className={`glassmorphism p-8 relative ${index % 2 === 0 ? "md:order-2" : "md:order-1"}`}>
          {/* Vertical line connector for mobile */}
          <div className="absolute left-[-2px] md:left-auto top-0 bottom-0 w-[1px] bg-white/10 md:hidden" />
          
          <h3 className="text-white text-[24px] font-bold tracking-tight">{experience.title}</h3>
          <p className="text-secondary text-[16px] font-medium mt-1 uppercase tracking-wider">
            {experience.company_name}
          </p>

          <ul className="mt-5 list-disc ml-5 space-y-2">
            {experience.points.map((point: string, idx: number) => (
              <li
                key={`experience-point-${idx}`}
                className="text-white/70 text-[14px] pl-1 tracking-tight"
              >
                {point}
              </li>
            ))}
          </ul>
          
          {/* Date for mobile */}
          <p className="md:hidden mt-4 text-secondary font-bold text-[14px] uppercase tracking-widest">
            {experience.date}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

const Experience = () => {
  return (
    <>
      <motion.div variants={textVariant(0.1)} className="text-center md:text-left mb-20">
        <p className="text-[12px] text-secondary uppercase tracking-[0.3em] font-semibold">Track Record</p>
        <h2 className="text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px] tracking-tighter">Experience.</h2>
      </motion.div>

      <div className="mt-20 flex flex-col">
        {experiences.map((experience, index) => (
          <ExperienceCard
            key={`experience-${index}`}
            index={index}
            experience={experience}
          />
        ))}
      </div>
    </>
  );
};

const WrappedExperience = SectionWrapper(Experience, "experience");
export default WrappedExperience;
