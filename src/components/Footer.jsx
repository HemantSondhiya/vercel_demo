import { motion } from "framer-motion"

export default function Footer() {
    return (
        <footer className="bg-[#050510] border-t border-white/5 pt-20 pb-10">
            <div className="max-w-6xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    <div className="md:col-span-1">
                        <a href="#" className="flex items-center gap-2 no-underline group mb-4">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#6C63FF] to-[#00D4AA] flex items-center justify-center font-bold text-white shadow-[0_0_20px_rgba(108,99,255,0.2)]">
                                N
                            </div>
                            <span className="font-['Outfit'] font-bold text-lg text-white tracking-tight">
                                NotesPitara
                            </span>
                        </a>
                        <p className="text-white/40 text-sm font-light leading-relaxed">
                            The premium open-source platform for university students to share and discover notes across the globe.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-4">Product</h4>
                        <ul className="space-y-3">
                            {['Explore', 'Universities', 'Upload Notes', 'Pricing'].map(link => (
                                <li key={link}><a href="#" className="text-sm text-white/50 hover:text-white transition-colors">{link}</a></li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-4">Company</h4>
                        <ul className="space-y-3">
                            {['About Us', 'Careers', 'Blog', 'Contact'].map(link => (
                                <li key={link}><a href="#" className="text-sm text-white/50 hover:text-white transition-colors">{link}</a></li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-4">Legal</h4>
                        <ul className="space-y-3">
                            {['Terms of Service', 'Privacy Policy', 'Cookie Policy'].map(link => (
                                <li key={link}><a href="#" className="text-sm text-white/50 hover:text-white transition-colors">{link}</a></li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-white/30 text-xs font-light">
                        © 2026 NotesPitara Inc. All rights reserved.
                    </p>
                    <div className="flex items-center gap-4">
                        {['Twitter', 'GitHub', 'Discord'].map(social => (
                            <a key={social} href="#" className="text-white/30 hover:text-white text-xs transition-colors">{social}</a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    )
}
