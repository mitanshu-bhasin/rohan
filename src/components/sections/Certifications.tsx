import { motion } from "framer-motion";
import { certifications } from "../../constants";
import { fadeIn, textVariant } from "../../utils/motion";
import SectionWrapper from "../../hoc/SectionWrapper";
import { Award, Calendar, ExternalLink } from "lucide-react";

interface CertificationCardProps {
  index: number;
  name: string;
  issuer: string;
  date: string;
  link: string;
}

const CertificationCard = ({
  index,
  name,
  issuer,
  date,
  link,
}: CertificationCardProps) => (
  <motion.div
    variants={fadeIn("up", "spring", index * 0.1, 0.75)}
    className="w-full glassmorphism p-8 flex flex-col justify-between cursor-default group"
  >
    <div>
      <div className="flex justify-between items-start">
        <Award className="text-white w-8 h-8 opacity-50 group-hover:opacity-100 transition-opacity" />
        <p className="text-secondary text-[12px] font-bold uppercase tracking-widest flex items-center gap-2">
          <Calendar className="w-3 h-3" />
          {date}
        </p>
      </div>
      <h3 className="text-white text-[24px] font-bold mt-6 tracking-tight leading-tight">
        {name}
      </h3>
      <p className="text-secondary text-[16px] mt-2 font-medium">
        {issuer}
      </p>
    </div>

    <div className="mt-8 flex justify-end">
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 text-white text-[14px] font-bold hover:gap-3 transition-all opacity-0 group-hover:opacity-100"
      >
        View Credentials <ExternalLink className="w-4 h-4" />
      </a>
    </div>
  </motion.div>
);

const Certifications = () => {
  return (
    <>
      <motion.div variants={textVariant(0.1)} className="text-center md:text-left">
        <p className="text-[12px] text-secondary uppercase tracking-[0.3em] font-semibold">Validation</p>
        <h2 className="text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px] tracking-tighter">Accreditations.</h2>
      </motion.div>

      <div className="mt-20 bento-grid">
        {certifications.map((cert, index) => (
          <CertificationCard key={`cert-${index}`} index={index} {...cert} />
        ))}
      </div>
    </>
  );
};

const WrappedCertifications = SectionWrapper(Certifications, "certifications");
export default WrappedCertifications;
