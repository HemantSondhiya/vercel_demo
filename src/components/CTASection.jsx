import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"
import { Send, Sparkles } from "lucide-react"

export default function CTASection() {
    // Magnetic Button Physics
    const x = useMotionValue(0)
    const y = useMotionValue(0)

    const mouseXSpring = useSpring(x, { stiffness: 150, damping: 15, mass: 0.1 })
    const mouseYSpring = useSpring(y, { stiffness: 150, damping: 15, mass: 0.1 })

    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        const centerX = rect.left + rect.width / 2
        const centerY = rect.top + rect.height / 2
        // Calculate distance from center
        const distanceX = e.clientX - centerX
        const distanceY = e.clientY - centerY
        // Move the button slightly towards the mouse
        x.set(distanceX * 0.2)
        y.set(distanceY * 0.2)
    }

    const handleMouseLeave = () => {
        x.set(0)
        y.set(0)
    }

    return (
        <section className="relative py-40 bg-[#020205] overflow-hidden flex items-center justify-center min-h-screen">

            {/* Dynamic Animated Particles / Stars */}
            <div className="absolute inset-0 pointer-events-none">
                {[...Array(20)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-1 h-1 bg-white rounded-full"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                        }}
                        animate={{
                            scale: [0, 1, 0],
                            opacity: [0, 0.8, 0],
                        }}
                        transition={{
                            duration: Math.random() * 3 + 2,
                            repeat: Infinity,
                            delay: Math.random() * 2,
                        }}
                    />
                ))}
            </div>

            {/* Massive Glowing Centerpeice */}
            <motion.div
                animate={{
                    scale: [1, 1.1, 1],
                    opacity: [0.4, 0.6, 0.4]
                }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[radial-gradient(circle,_rgba(108,99,255,0.15)_0%,_transparent_60%)] rounded-full blur-[80px] pointer-events-none"
            />

            <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 50 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: "-20px" }}
                transition={{ duration: 1, type: "spring", bounce: 0.5 }}
                className="relative z-10 text-center px-6 max-w-4xl mx-auto flex flex-col items-center"
            >
                <div className="w-20 h-20 mb-10 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center shadow-[0_0_50px_rgba(255,255,255,0.05)] relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#6C63FF]/30 to-[#00D4AA]/30 animate-spin-slow" />
                    <Sparkles className="w-10 h-10 text-white relative z-10" />
                </div>

                <h2 className="text-6xl md:text-8xl lg:text-[100px] font-['Outfit'] font-[900] text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40 tracking-tighter mb-8 leading-[0.9] drop-shadow-2xl">
                    Ready to scale.
                </h2>

                <p className="text-xl md:text-2xl text-white/40 mb-14 font-light max-w-2xl mx-auto leading-relaxed">
                    Access the largest verified database of university notes on the internet. Stop searching. Start studying.
                </p>

                {/* Magnetic Hover Button Container */}
                <motion.div
                    onMouseMove={handleMouseMove}
                    onMouseLeave={handleMouseLeave}
                    className="p-8 cursor-pointer relative"
                >
                    <motion.button
                        style={{ x: mouseXSpring, y: mouseYSpring }}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className="group relative px-12 py-6 rounded-full bg-white text-black font-[900] text-xl overflow-hidden shadow-[0_0_80px_rgba(255,255,255,0.2)] flex items-center justify-center gap-4 transform-gpu"
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-[#6C63FF]/20 to-[#00D4AA]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        <span className="relative z-10 tracking-widest uppercase text-sm flex items-center gap-3">
                            Join Now <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </span>
                    </motion.button>
                </motion.div>
            </motion.div>
        </section>
    )
}
