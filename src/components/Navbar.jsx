import { motion, useScroll, useTransform } from "framer-motion"
import { useState, useEffect } from "react"
import { cn } from "../lib/utils"

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const onScroll = () => {
            setScrolled(window.scrollY > 20)
        }
        window.addEventListener("scroll", onScroll)
        return () => window.removeEventListener("scroll", onScroll)
    }, [])

    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-0 inset-x-0 z-50 flex justify-center mt-6 px-4 pointer-events-none"
        >
            <div
                className={cn(
                    "pointer-events-auto flex items-center justify-between px-6 py-4 border rounded-[2rem] transition-all duration-700 w-full max-w-5xl",
                    scrolled
                        ? "bg-black/60 border-white/10 backdrop-blur-2xl shadow-[0_20px_80px_rgba(0,0,0,0.8)]"
                        : "bg-transparent border-transparent"
                )}
            >
                {/* Logo */}
                <a href="#" className="flex items-center gap-3 no-underline group">
                    <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center font-bold text-black shadow-[0_0_30px_rgba(255,255,255,0.4)] group-hover:shadow-[0_0_50px_rgba(255,255,255,0.8)] transition-all">
                        N
                    </div>
                    <span className="font-['Outfit'] font-[900] text-xl text-white tracking-tighter mix-blend-difference">
                        NotesPitara
                    </span>
                </a>

                {/* Links */}
                <div className="hidden md:flex items-center gap-8 ml-8">
                    {["Features", "Workflow", "Manifesto"].map((link) => (
                        <a
                            key={link}
                            href={`#${link.toLowerCase().replace(/ /g, "-")}`}
                            className="text-sm font-medium text-white/50 hover:text-white transition-colors"
                        >
                            {link}
                        </a>
                    ))}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-6">
                    <a href="#" className="text-sm font-medium text-white/50 hover:text-white transition-colors hidden sm:block">
                        Log in
                    </a>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-6 py-2.5 rounded-full bg-white/10 border border-white/20 text-white text-sm font-semibold tracking-wide hover:bg-white hover:text-black transition-colors backdrop-blur-md"
                    >
                        Join Network
                    </motion.button>
                </div>
            </div>
        </motion.nav>
    )
}
