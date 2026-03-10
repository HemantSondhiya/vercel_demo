import { motion } from "framer-motion"

const steps = [
    {
        num: "1",
        title: "Link your college.",
        desc: "Connect your .edu email to instantly unlock your specific curriculum.",
    },
    {
        num: "2",
        title: "Grab the notes.",
        desc: "Search topics, download highly-rated PDFs, and start studying.",
    },
    {
        num: "3",
        title: "Ace the test.",
        desc: "Walk into the exam hall with absolute confidence.",
    }
]

export default function HowItWorks() {
    return (
        <section className="py-40 bg-[#020205] relative overflow-hidden">

            {/* Background radial lines */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:30px_30px] opacity-30 pointer-events-none" />

            <div className="max-w-[1000px] mx-auto px-6 relative z-10">

                <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8">
                    <motion.h2
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                        style={{ willChange: "transform, opacity" }}
                        className="text-5xl md:text-7xl font-['Outfit'] font-[900] text-white tracking-tighter leading-tight"
                    >
                        Three steps to <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00D4AA] to-[#6C63FF]">
                            perfection.
                        </span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        style={{ willChange: "transform, opacity" }}
                        className="text-xl text-white/40 font-light max-w-xs md:text-right"
                    >
                        We've stripped away the friction. Just pure velocity.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 gap-12 relative">

                    {/* Connected floating steps */}
                    {steps.map((step, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 40, scale: 0.95 }}
                            whileInView={{ opacity: 1, y: 0, scale: 1 }}
                            viewport={{ once: true, margin: "0px" }}
                            transition={{ duration: 1, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                            whileHover={{ y: -10, scale: 1.02, transition: { type: "spring", stiffness: 400, damping: 25 } }}
                            style={{ willChange: "transform, opacity" }}
                            className="group relative flex flex-col md:flex-row items-center gap-8 md:gap-12 p-8 md:p-12 rounded-[40px] bg-[#0A0A15] border border-white/10 hover:border-white/20 transition-colors duration-500 shadow-2xl overflow-hidden transform-gpu"
                        >
                            {/* Static optimized glow on hover via opacity */}
                            <div className="absolute -inset-px rounded-[40px] opacity-0 transition-opacity duration-300 group-hover:opacity-100 pointer-events-none shadow-[0_40px_100px_rgba(0,0,0,0.6)] z-[-1]" />
                            {/* Internal glowing line animation per card */}
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#6C63FF] to-transparent -translate-x-full group-hover:animate-[strike_1.5s_ease-in-out_infinite]" />

                            {/* Massive Number */}
                            <div className="w-24 h-24 shrink-0 rounded-full bg-gradient-to-br from-white/10 to-transparent border border-white/20 flex items-center justify-center shadow-[inset_0_0_20px_rgba(255,255,255,0.05)] group-hover:scale-110 transition-transform duration-500">
                                <span className="text-4xl font-[900] font-['Outfit'] text-white">0{step.num}</span>
                            </div>

                            <div className="flex flex-col text-center md:text-left">
                                <h3 className="text-3xl md:text-4xl font-[900] font-['Outfit'] text-white mb-4 tracking-tight group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-white/50 transition-all duration-300">
                                    {step.title}
                                </h3>
                                <p className="text-[19px] text-white/50 font-light leading-relaxed max-w-xl">
                                    {step.desc}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    )
}
