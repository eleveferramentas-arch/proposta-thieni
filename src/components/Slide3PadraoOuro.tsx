'use client';

import { motion } from "framer-motion";

export function Slide3PadraoOuro() {
    return (
        <section id="slide3" className="slide relative bg-[#000000] flex flex-col md:flex-row overflow-hidden">
            {/* Lado A: Retórica Forte */}
            <div className="w-full md:w-1/2 h-full min-h-screen flex flex-col justify-center px-12 lg:px-24 bg-[#050505] relative z-10 py-24">

                <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: 48 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="h-1 bg-[#F35E18]/80 mb-8 rounded-r-full"
                />

                <motion.h2
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="font-black text-6xl md:text-7xl lg:text-8xl text-white uppercase leading-[0.85] tracking-tighter font-sans"
                >
                    O Fim <br />
                    Do Invi<br />
                    <span className="relative inline-block">
                        Sível<span className="text-[#F35E18]">.</span>
                    </span>
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="italic text-xl text-gray-400 mt-10 max-w-md leading-relaxed font-serif"
                >
                    "Excelência sem percepção é desperdício. Nós vamos tirá-la da cadeira de executora de conteúdo e posicioná-la como a Mentora de toda essa estrutura."
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.7 }}
                    className="mt-12"
                >
                    <button className="group relative px-8 py-4 bg-transparent overflow-hidden rounded-none border border-white/20 hover:border-[#F35E18]/50 transition-colors">
                        <div className="absolute inset-0 w-0 bg-[#F35E18] transition-all duration-500 ease-out group-hover:w-full" />
                        <span className="relative z-10 text-xs tracking-[0.2em] font-bold text-white uppercase mix-blend-difference font-sans">
                            A Marca de Desejo
                        </span>
                    </button>
                </motion.div>
            </div>

            {/* Lado B: Glassmorphism */}
            <div className="w-full md:w-1/2 min-h-screen relative bg-[#0A0A0A] flex items-center justify-center overflow-hidden py-24">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(243,94,24,0.08)_0%,transparent_70%)]" />

                <motion.div
                    initial={{ opacity: 0, scale: 0.8, rotate: 10 }}
                    whileInView={{ opacity: 1, scale: 1, rotate: 2 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 40, delay: 0.4 }}
                    className="relative z-20 w-[60%] lg:w-[45%] max-w-sm aspect-[9/16] rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-2xl shadow-[0_0_50px_rgba(0,0,0,0.5)] p-2 hover:rotate-0 transition-transform duration-700 ease-out group cursor-pointer"
                >
                    <div className="w-full h-full bg-[#050505] rounded-[1.5rem] overflow-hidden relative border border-black group-hover:border-[#F35E18]/30 transition-colors duration-500">
                        <div
                            className="absolute inset-0 bg-cover bg-center opacity-70 grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105"
                            style={{ backgroundImage: "url('/src/mari-depois.jpg')" }}
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

                        <div className="absolute top-0 w-full p-4 flex justify-between items-center bg-gradient-to-b from-black/80 to-transparent z-10">
                            <div className="w-6 h-6 rounded-full bg-white/20 backdrop-blur-sm" />
                            <div className="text-white/80 text-[10px] tracking-widest uppercase font-bold font-sans">Direção Eleve</div>
                        </div>

                        <div className="absolute bottom-6 left-0 w-full px-6 z-10">
                            <div className="w-full h-[1px] bg-white/20 mb-3" />
                            <h3 className="text-white font-bold tracking-wide uppercase text-xs font-sans">Padrão Ouro</h3>
                            <p className="italic text-gray-400 text-[10px] mt-1 font-serif">Sua imagem convertendo no mudo.</p>
                        </div>
                    </div>

                    <div className="absolute -inset-1 bg-gradient-to-tr from-[#F35E18]/0 via-[#F35E18]/20 to-transparent rounded-[2.5rem] opacity-0 group-hover:opacity-100 blur-md transition-opacity duration-700 -z-10" />
                </motion.div>
            </div>
        </section>
    );
}
