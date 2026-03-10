import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion"
import { Search, Zap, ShieldCheck, Share2, Crown, BrainCircuit } from "lucide-react"

const features = [
    {
        icon: Search,
        title: "Semantic Global Search",
        desc: "Find exact lecture slides in milliseconds. Our AI understands context.",
        color: "#6C63FF"
    },
    {
        icon: Zap,
        title: "Instant File Access",
        desc: "No paywalls. No wait timers. Hit download and get studying.",
        color: "#00D4AA"
    },
    {
        icon: ShieldCheck,
        title: "Verified Quality",
        desc: "Every document is peer-reviewed to ensure absolute accuracy.",
        color: "#E040FB"
    },
    {
        icon: BrainCircuit,
        title: "Smart Summaries",
        desc: "AI extracts the core concepts into bullet points automatically.",
        color: "#FFBD2E"
    },
    {
        icon: Crown,
        title: "Leaderboards",
        desc: "Top contributors earn massive reputation across the global network.",
        color: "#FF5F56"
    },
    {
        icon: Share2,
        title: "Collaborative Folders",
        desc: "Share your custom curriculum instantly with your study group.",
        color: "#27C93F"
    }
]

// Glowing Bento Card with interactive mouse spotlight border
function FeatureCard({ feature, index }) {
    let mouseX = useMotionValue(0);
    let mouseY = useMotionValue(0);

    function handleMouseMove({ currentTarget, clientX, clientY }) {
        let { left, top } = currentTarget.getBoundingClientRect();
        mouseX.set(clientX - left);
        mouseY.set(clientY - top);
    }

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "0px" }}
            transition={{ duration: 1, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -8, scale: 1.02, transition: { type: "spring", stiffness: 400, damping: 25 } }}
            onMouseMove={handleMouseMove}
            style={{ willChange: "transform, opacity" }}
            className="group relative flex flex-col justify-between overflow-hidden rounded-[32px] bg-[#0A0A15] p-8 md:p-10 border border-white/[0.05] hover:border-white/[0.1] shadow-xl transform-gpu"
        >
            {/* Magnetic Spotlight Effect on Border */}
            <motion.div
                className="pointer-events-none absolute -inset-px rounded-[32px] opacity-0 transition duration-300 group-hover:opacity-100"
                style={{
                    background: useMotionTemplate`
                        radial-gradient(
                        600px circle at ${mouseX}px ${mouseY}px,
                        ${feature.color}30,
                        transparent 40%
                        )
                    `,
                }}
            />

            {/* Premium optimized shadow glow triggered by opacity */}
            <div className="absolute -inset-px rounded-[32px] opacity-0 transition-opacity duration-300 group-hover:opacity-100 pointer-events-none shadow-[0_30px_60px_rgba(0,0,0,0.6)]" />

            {/* Soft inner glow */}
            <div
                className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-700 pointer-events-none mix-blend-screen"
                style={{ background: `radial-gradient(circle at top right, ${feature.color}, transparent 60%)` }}
            />

            <div className="relative z-10">
                <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center mb-8 shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3"
                    style={{ backgroundColor: `${feature.color}15`, border: `1px solid ${feature.color}30` }}
                >
                    <feature.icon className="w-7 h-7" style={{ color: feature.color }} />
                </div>
                <h3 className="text-2xl font-bold font-['Outfit'] text-white mb-3 tracking-tight">
                    {feature.title}
                </h3>
                <p className="text-white/50 leading-relaxed font-light">
                    {feature.desc}
                </p>
            </div>
        </motion.div>
    )
}

export default function FeaturesSection() {
    return (
        <section id="features" className="py-40 bg-[#020205] relative z-10">
            <div className="max-w-[1400px] mx-auto px-6">

                <div className="text-center mb-24">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="inline-block px-4 py-2 rounded-full border border-white/10 bg-white/5 mb-6 text-[#00D4AA] text-sm font-semibold tracking-wide uppercase"
                    >
                        Feature Set
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
                        className="text-5xl md:text-7xl font-['Outfit'] font-[900] text-white tracking-tighter"
                    >
                        Designed to <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/40">dominate.</span>
                    </motion.h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-max">
                    {features.map((feat, i) => (
                        <FeatureCard key={i} feature={feat} index={i} />
                    ))}
                </div>

            </div>
        </section>
    )
}
