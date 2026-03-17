import { motion } from "framer-motion";
import { projects } from "../../constants";
import { fadeIn, textVariant } from "../../utils/motion";
import SectionWrapper from "../../hoc/SectionWrapper";
import { Github, ExternalLink } from "lucide-react";

interface ProjectCardProps {
  index: number;
  name: string;
  description: string;
  tags: { name: string; color: string }[];
  image: string;
  source_code_link: string;
  live_link: string;
}

const ProjectCard = ({
  index,
  name,
  description,
  tags,
  image,
  source_code_link,
  live_link,
}: ProjectCardProps) => {
  return (
    <motion.div variants={fadeIn("up", "spring", index * 0.1, 0.75)} className="group">
      <div className="glassmorphism p-4 h-full flex flex-col">
        <div className="relative w-full h-[230px] overflow-hidden rounded-lg">
          <img
            src={image}
            alt="project_image"
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-105 group-hover:scale-110"
          />

          <div className="absolute inset-0 flex justify-end m-3 gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <div
              onClick={() => window.open(source_code_link, "_blank")}
              className="black-gradient w-10 h-10 rounded-full flex justify-center items-center cursor-pointer border border-white/10 hover:border-white/30"
            >
              <Github className="w-1/2 h-1/2 text-white" />
            </div>
            <div
              onClick={() => window.open(live_link, "_blank")}
              className="black-gradient w-10 h-10 rounded-full flex justify-center items-center cursor-pointer border border-white/10 hover:border-white/30"
            >
              <ExternalLink className="w-1/2 h-1/2 text-white" />
            </div>
          </div>
        </div>

        <div className="mt-5 px-2 grow">
          <h3 className="text-white font-bold text-[24px] tracking-tight">{name}</h3>
          <p className="mt-2 text-secondary text-[14px] leading-relaxed">{description}</p>
        </div>

        <div className="mt-6 flex flex-wrap gap-2 px-2 pb-2">
          {tags.map((tag) => (
            <p
              key={`${name}-${tag.name}`}
              className={`text-[12px] uppercase font-bold tracking-widest ${tag.color}`}
            >
              #{tag.name}
            </p>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  return (
    <>
      <motion.div variants={textVariant(0.1)} className="text-center md:text-left">
        <p className="text-[12px] text-secondary uppercase tracking-[0.3em] font-semibold">Excellence</p>
        <h2 className="text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px] tracking-tighter">Case Studies.</h2>
      </motion.div>

      <div className="w-full flex justify-center md:justify-start">
        <motion.p
          variants={fadeIn("", "", 0.2, 1)}
          className="mt-6 text-secondary text-[18px] max-w-3xl leading-[1.6]"
        >
          Following are selected works that demonstrate my technical expertise 
          in scalable architectures. Each project reflects a commitment to 
          minimalist design and engineering precision.
        </motion.p>
      </div>

      <div className="mt-20 bento-grid">
        {projects.map((project, index) => (
          <ProjectCard key={`project-${index}`} index={index} {...project} />
        ))}
      </div>
    </>
  );
};

const WrappedProjects = SectionWrapper(Projects, "work");
export default WrappedProjects;
