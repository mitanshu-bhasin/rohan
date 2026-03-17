import { technologies } from "../../constants";

const TechMarquee = () => {
  return (
    <div className="py-20 overflow-hidden bg-black/50 border-y border-white/5 backdrop-blur-sm">
      <div className="flex whitespace-nowrap animate-marquee">
        {/* First set of technologies */}
        {technologies.map((tech, index) => (
          <div
            key={`tech-1-${index}`}
            className="flex items-center gap-4 px-12 group cursor-default marquee-item"
          >
            <span className="text-secondary group-hover:text-white transition-colors text-[24px] font-bold tracking-tighter opacity-50 group-hover:opacity-100 uppercase">
              {tech.name}
            </span>
            <div className="w-2 h-2 rounded-full bg-white/10 group-hover:bg-white/40 mb-1" />
          </div>
        ))}
        {/* Duplicate set for seamless loop */}
        {technologies.map((tech, index) => (
          <div
            key={`tech-2-${index}`}
            className="flex items-center gap-4 px-12 group cursor-default marquee-item"
          >
            <span className="text-secondary group-hover:text-white transition-colors text-[24px] font-bold tracking-tighter opacity-50 group-hover:opacity-100 uppercase">
              {tech.name}
            </span>
            <div className="w-2 h-2 rounded-full bg-white/10 group-hover:bg-white/40 mb-1" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default TechMarquee;
