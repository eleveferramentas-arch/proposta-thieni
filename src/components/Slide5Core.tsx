'use client';

import { motion } from "framer-motion";

export function Slide5Core() {
    return (
        <section id="slide5" className="slide relative w-full h-screen bg-[#000000] overflow-hidden flex flex-col justify-center items-center text-center">
            {/* Background Cinematográfico - Imagem escura c/ zoom lento */}
            <div className="absolute inset-0 z-0">
                <motion.div
                    initial={{ scale: 1 }}
                    animate={{ scale: 1.05 }}
                    transition={{ duration: 20, repeat: Infinity, repeatType: "reverse", ease: "linear" }}
                    className="w-full h-full bg-cover bg-center opacity-40 mix-blend-luminosity"
                    style={{ backgroundImage: "url('/src/captacao-bg.jpg')" }}
                />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#000000_100%)] opacity-90" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black" />
            </div>

            <div className="relative z-20 max-w-4xl px-6 flex flex-col items-center">
                {/* Play Button */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, type: "spring" }}
                    className="w-20 h-20 rounded-full border border-white/20 bg-white/5 backdrop-blur-md flex items-center justify-center mb-10 group cursor-pointer hover:border-[#F35E18]/50 hover:bg-[#F35E18]/10 transition-all duration-500"
                >
                    <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[12px] border-l-white border-b-[8px] border-b-transparent ml-1 group-hover:border-l-[#F35E18] transition-colors" />
                    <div className="absolute w-full h-full rounded-full border border-white/10 animate-[ping_2s_ease-out_infinite]" />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="px-6 py-1 border-b border-[#F35E18]/50 mb-6"
                >
                    <span className="font-sans text-[10px] tracking-[0.3em] font-bold text-[#F35E18] uppercase">
                        O Core Business
                    </span>
                </motion.div>

                <motion.h2
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="font-black text-5xl md:text-7xl lg:text-8xl text-white uppercase tracking-tighter leading-[0.9] mb-8 font-sans"
                >
                    Direção <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-[#F35E18]">
                        Cinematográfica.
                    </span>
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    className="italic text-xl md:text-2xl text-gray-300 max-w-2xl leading-relaxed font-serif"
                >
                    "Nós enviamos nosso equipamento Red / SonyFX e Diretor de Arte até Ijuí. Captamos 30 dias de Autoridade Máxima em apenas 4 horas da sua agenda."
                </motion.p>

                <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: "25%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 1 }}
                    className="mt-12 h-[1px] bg-gradient-to-r from-transparent via-[#F35E18]/50 to-transparent"
                />

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 1.2 }}
                    className="mt-6 flex gap-12 font-sans text-white/50 text-[10px] uppercase tracking-widest font-bold"
                >
                    <span>01 Dia de Setup</span>
                    <span>•</span>
                    <span>04 Horas de Gravação</span>
                    <span>•</span>
                    <span className="text-[#F35E18]">30 Dias de Entrega</span>
                </motion.div>
            </div>
        </section>
    );
}
