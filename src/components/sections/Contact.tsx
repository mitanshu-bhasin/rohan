import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { slideIn } from "../../utils/motion";
import SectionWrapper from "../../hoc/SectionWrapper";
import { Mail, Download, Send } from "lucide-react";

const Contact = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Mock sumbit
    setTimeout(() => {
      setLoading(false);
      alert("Thank you. I will get back to you as soon as possible.");
      setForm({ name: "", email: "", message: "" });
    }, 2000);
  };

  return (
    <div className="flex xl:flex-row flex-col gap-10 overflow-hidden pt-20">
      <motion.div
        variants={slideIn("left", "tween", 0.2, 1)}
        className="flex-[0.75] glassmorphism p-8 md:p-12"
      >
        <p className="text-[12px] text-secondary uppercase tracking-[0.3em] font-semibold">Connection</p>
        <h3 className="text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px] tracking-tighter">Get in Touch.</h3>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="mt-12 flex flex-col gap-8"
        >
          <label className="flex flex-col">
            <span className="text-white font-bold mb-4 text-[14px] uppercase tracking-widest">Full Name</span>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your identifier"
              className="bg-black/20 py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border border-white/5 focus:border-white/20 transition-all font-medium"
              required
            />
          </label>
          <label className="flex flex-col">
            <span className="text-white font-bold mb-4 text-[14px] uppercase tracking-widest">Email Address</span>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Where can I reach you?"
              className="bg-black/20 py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border border-white/5 focus:border-white/20 transition-all font-medium"
              required
            />
          </label>
          <label className="flex flex-col">
            <span className="text-white font-bold mb-4 text-[14px] uppercase tracking-widest">Message</span>
            <textarea
              rows={7}
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="What vision shall we build?"
              className="bg-black/20 py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border border-white/5 focus:border-white/20 transition-all font-medium resize-none"
              required
            />
          </label>

          <button
            type="submit"
            className="bg-white py-4 px-10 outline-none w-fit text-black font-bold shadow-premium rounded-full hover:bg-gray-200 transition-all flex items-center gap-2"
          >
            {loading ? "Transmitting..." : "Send Transmission"} <Send className="w-4 h-4" />
          </button>
        </form>
      </motion.div>

      <motion.div
        variants={slideIn("right", "tween", 0.2, 1)}
        className="xl:flex-1 flex flex-col gap-8 justify-center"
      >
        <div className="glassmorphism p-8 flex flex-col gap-4">
          <Mail className="w-10 h-10 text-white opacity-50" />
          <h4 className="text-white text-2xl font-bold tracking-tight">Direct Channel</h4>
          <p className="text-secondary text-lg">rohan@explyra.me</p>
          <a href="mailto:rohan@explyra.me" className="text-white font-bold mt-2 hover:underline">Start a Conversation →</a>
        </div>

        <div className="glassmorphism p-8 flex flex-col gap-4">
          <Download className="w-10 h-10 text-white opacity-50" />
          <h4 className="text-white text-2xl font-bold tracking-tight">Technical CV</h4>
          <p className="text-secondary text-lg">Download my latest experience profile.</p>
          <a href="#" className="text-white font-bold mt-2 hover:underline">Download PDF →</a>
        </div>
      </motion.div>
    </div>
  );
};

const WrappedContact = SectionWrapper(Contact, "contact");
export default WrappedContact;
