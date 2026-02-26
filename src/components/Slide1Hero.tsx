'use client';

import { motion } from "framer-motion";

export function Slide1Hero() {
    return (
        <section id="slide1" className="slide relative flex flex-col justify-center items-center text-center overflow-hidden">
            {/* Background Image */}
            <motion.div
                initial={{ scale: 1.1, opacity: 0 }}
                animate={{ scale: 1, opacity: 0.2 }}
                transition={{ duration: 2, ease: "easeOut" }}
                className="absolute inset-0 z-0 grayscale bg-cover bg-center"
                style={{ backgroundImage: "url('/src/back1.png')" }}
            />

            {/* Overlays */}
            <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/60 via-transparent to-[#050505]" />
            <div className="absolute inset-0 z-10 bg-[radial-gradient(circle_at_center,transparent_0%,#050505_100%)] opacity-80" />

            {/* Top Left Logo */}
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 0.7, x: 0 }}
                transition={{ duration: 1, delay: 0.5 }}
                className="absolute top-8 left-8 z-30 hover:opacity-100 transition-opacity duration-500"
            >
                <span className="font-bold text-white tracking-widest text-sm uppercase font-sans">
                    ELEVE STUDIO
                </span>
            </motion.div>

            {/* Main Content */}
            <div className="relative z-20 max-w-5xl px-6 flex flex-col items-center">
                {/* Animated Accent Line */}
                <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 96, opacity: 1 }}
                    transition={{ duration: 1, delay: 0.8 }}
                    className="w-1 bg-gradient-to-b from-transparent via-[#F35E18]/80 to-transparent mb-8 animate-pulse"
                />

                {/* Title */}
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 1 }}
                    className="font-black text-5xl md:text-7xl lg:text-8xl text-white tracking-tighter uppercase leading-[0.9] mb-8 font-sans"
                >
                    Proposta Estratégica: <br />
                    <span className="text-gray-300">Dra. Thieni Kaefer</span>
                </motion.h1>

                {/* Subtitle */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 1.5 }}
                    className="italic text-xl md:text-2xl text-gray-400 max-w-3xl leading-relaxed font-serif"
                >
                    "Excelência sem percepção é desperdício de potencial. Garantindo que a sua vitrine digital acompanhe o peso do seu bisturi e da sua liderança global."
                </motion.p>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                transition={{ duration: 1, delay: 2 }}
                className="absolute bottom-12 z-30 flex flex-col items-center animate-bounce"
            >
                <span className="text-[10px] tracking-[0.2em] text-white uppercase mb-3 font-sans">
                    Role para descobrir
                </span>
                <div className="w-6 h-10 border border-white/30 rounded-full flex justify-center p-1 backdrop-blur-sm shadow-[0_0_15px_rgba(255,255,255,0.05)]">
                    <div className="w-1 h-2 bg-white rounded-full animate-[ping_1.5s_infinite]" />
                </div>
            </motion.div>
        </section>
    );
}
