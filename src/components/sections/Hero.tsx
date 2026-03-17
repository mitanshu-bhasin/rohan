import { motion, useMotionValue, useSpring } from "framer-motion";
import StarsCanvas from "../canvas/Stars";
import { useEffect } from "react";

const Hero = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 500, damping: 50 });
  const springY = useSpring(mouseY, { stiffness: 500, damping: 50 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <section className="relative w-full h-screen mx-auto flex flex-col justify-center items-center overflow-hidden">
      <div 
        className="absolute inset-0 z-0 spotlight pointer-events-none" 
        style={{
          // @ts-expect-error spring values used in css vars
          "--x": `${springX}px`,
          "--y": `${springY}px`,
        }}
      />
      
      <div className="relative z-10 flex flex-col items-center text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-white font-black lg:text-[100px] sm:text-[80px] xs:text-[60px] text-[50px] lg:leading-[110px] tracking-tight">
            Rohan <span className="text-gradient">Krishnagoudar</span>
          </h1>
          <p className="text-secondary font-medium lg:text-[24px] sm:text-[20px] xs:text-[18px] text-[16px] mt-4 max-w-2xl mx-auto">
            Design. Engineer. Deploy. <br className="sm:block hidden" />
            Building the next generation of AI-driven web architectures.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-12 flex gap-4"
        >
          <a href="#work" className="bg-white text-black px-8 py-3 rounded-full font-bold hover:bg-gray-200 transition-colors">
            View Work
          </a>
          <a href="#contact" className="border border-white/10 px-8 py-3 rounded-full font-bold hover:bg-white/5 transition-colors">
            Contact Me
          </a>
        </motion.div>
      </div>

      <StarsCanvas />

      <div className="absolute xs:bottom-10 bottom-32 w-full flex justify-center items-center">
        <a href="#about">
          <div className="w-[30px] h-[54px] rounded-3xl border-2 border-secondary/20 flex justify-center items-start p-2">
            <motion.div
              animate={{
                y: [0, 24, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: "loop",
              }}
              className="w-3 h-3 rounded-full bg-secondary mb-1"
            />
          </div>
        </a>
      </div>
    </section>
  );
};

export default Hero;
