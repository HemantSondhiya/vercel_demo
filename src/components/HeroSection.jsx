import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"
import { Sparkles, MoveRight, Layers, FileText, Zap } from "lucide-react"

export default function HeroSection() {
    // 3D Tilt Physics for the main mockup
    const x = useMotionValue(0)
    const y = useMotionValue(0)

    const mouseXSpring = useSpring(x)
    const mouseYSpring = useSpring(y)

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"])
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"])

    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        const width = rect.width
        const height = rect.height
        const mouseX = e.clientX - rect.left
        const mouseY = e.clientY - rect.top
        const xPct = mouseX / width - 0.5
        const yPct = mouseY / height - 0.5
        x.set(xPct)
        y.set(yPct)
    }

    const handleMouseLeave = () => {
        x.set(0)
        y.set(0)
    }

    return (
        <section className="relative min-h-[120vh] bg-[#020205] overflow-hidden flex items-center justify-center pt-24 pb-32 perspective-[2000px]">

            {/* Aurora Ambient Background */}
            <div className="absolute inset-0 pointer-events-none">
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        rotate: [0, 90, 0],
                        opacity: [0.3, 0.5, 0.3]
                    }}
                    transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -top-[20%] left-[10%] w-[60vw] h-[60vw] bg-[conic-gradient(at_bottom_left,_var(--tw-gradient-stops))] from-[#6C63FF]/30 via-[#00D4AA]/10 to-transparent rounded-full blur-[100px]"
                />
                <motion.div
                    animate={{
                        scale: [1, 1.3, 1],
                        rotate: [0, -90, 0],
                        opacity: [0.2, 0.4, 0.2]
                    }}
                    transition={{ duration: 25, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                    className="absolute top-[40%] right-[-10%] w-[50vw] h-[50vw] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#E040FB]/20 via-[#00D4AA]/5 to-transparent rounded-full blur-[120px]"
                />
            </div>

            <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                {/* Left: Typography */}
                <div className="flex flex-col items-center lg:items-start text-center lg:text-left">

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: -20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl mb-8 group overflow-hidden relative cursor-pointer"
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-[#6C63FF]/20 to-[#00D4AA]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <Sparkles className="w-4 h-4 text-[#00D4AA] animate-pulse" />
                        <span className="text-sm font-semibold text-white/90 relative z-10">
                            The smartest way to study
                        </span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                        style={{ willChange: "transform, opacity" }}
                        className="text-[64px] md:text-[80px] lg:text-[96px] font-[900] tracking-tighter leading-[1.05] text-white font-['Outfit'] mb-6"
                    >
                        Unlock <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6C63FF] via-[#00D4AA] to-[#E040FB] animate-gradient-xy">
                            your potential.
                        </span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                        style={{ willChange: "transform, opacity" }}
                        className="text-xl md:text-2xl text-white/50 font-light max-w-xl leading-relaxed mb-10"
                    >
                        Join the elite network of students sharing verified course materials, instantly.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
                        style={{ willChange: "transform, opacity" }}
                        className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
                    >
                        <button className="group relative px-8 py-4 bg-white text-black rounded-2xl font-bold text-lg overflow-hidden flex items-center justify-center gap-3 transition-transform hover:scale-105 active:scale-95 shadow-[0_0_40px_rgba(255,255,255,0.2)]">
                            <span className="relative z-10 flex items-center gap-2 tracking-wide">
                                Get Started
                                <MoveRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </span>
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                        </button>
                        <button className="px-8 py-4 rounded-2xl border border-white/20 bg-white/5 text-white font-semibold text-lg hover:bg-white/10 hover:border-white/30 backdrop-blur-md transition-all">
                            Browse Notes
                        </button>
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 50 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                    className="relative lg:h-[600px] flex items-center justify-center p-10"
                    style={{ perspective: 2000, willChange: "transform, opacity" }}
                >
                    <motion.div
                        onMouseMove={handleMouseMove}
                        onMouseLeave={handleMouseLeave}
                        style={{
                            rotateX,
                            rotateY,
                            transformStyle: "preserve-3d"
                        }}
                        className="relative w-full max-w-[500px] aspect-[4/5] rounded-[40px] border border-white/20 bg-[#0A0A15]/80 backdrop-blur-3xl shadow-[0_40px_100px_rgba(0,0,0,0.8),inset_0_0_80px_rgba(108,99,255,0.1)] p-8 flex flex-col justify-between group cursor-crosshair overflow-hidden transform-gpu"
                    >
                        {/* Dynamic Mouse Spotlight inside card */}
                        <motion.div
                            className="absolute -inset-px rounded-[40px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-0"
                            style={{
                                background: useTransform(
                                    [mouseXSpring, mouseYSpring],
                                    ([x, y]) => `radial-gradient(800px circle at ${(x + 0.5) * 100}% ${(y + 0.5) * 100}%, rgba(255,255,255,0.06), transparent 40%)`
                                )
                            }}
                        />

                        <div className="relative z-10" style={{ transform: "translateZ(40px)" }}>
                            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#6C63FF] to-[#00D4AA] flex items-center justify-center shadow-[0_0_30px_rgba(108,99,255,0.5)] mb-8">
                                <Layers className="text-white w-8 h-8" />
                            </div>

                            <h3 className="text-3xl font-[900] font-['Outfit'] text-white mb-2 tracking-tight">
                                Computer Science 101
                            </h3>
                            <p className="text-white/50 text-sm font-medium">Stanford University • 4,203 Downloads</p>
                        </div>

                        <div className="relative z-10 space-y-4" style={{ transform: "translateZ(60px)" }}>
                            {/* Fake files */}
                            {[
                                { icon: FileText, title: "Midterm Guide.pdf", color: "#FF6B6B" },
                                { icon: Zap, title: "Lecture 4 Slides.pdf", color: "#00D4AA" }
                            ].map((item, i) => (
                                <motion.div
                                    key={i}
                                    whileHover={{ x: 10, scale: 1.02 }}
                                    className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors cursor-pointer"
                                >
                                    <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${item.color}20` }}>
                                        <item.icon className="w-5 h-5 flex-shrink-0" style={{ color: item.color }} />
                                    </div>
                                    <span className="text-white font-medium text-sm flex-1">{item.title}</span>
                                    <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-xs text-white/50">
                                        ⇣
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                    </motion.div>
                </motion.div>

            </div>
        </section>
    )
}
