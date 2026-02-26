'use client';

import { motion } from "framer-motion";

export function Slide2Lacuna() {
    return (
        <section id="slide2" className="slide relative bg-[#0A0A0A] flex flex-col justify-center items-center py-24 overflow-hidden">
            <div className="relative z-20 max-w-7xl w-full px-6 flex flex-col lg:flex-row gap-8 lg:gap-16 items-center">

                {/* Esquerda: Retórica da Dor */}
                <div className="w-full lg:w-1/2 flex flex-col items-start gap-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="px-4 py-1 border border-[#F35E18]/30 rounded-full bg-[#F35E18]/10 backdrop-blur-sm"
                    >
                        <span className="text-[10px] tracking-widest text-[#F35E18] uppercase font-sans">O Diagnóstico</span>
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="font-black text-4xl md:text-5xl lg:text-6xl text-white uppercase leading-[1.05] tracking-tight font-sans"
                    >
                        O Ralo de Horas <br />
                        <span className="text-gray-500">e a Diluição da Presença</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 }}
                        className="italic text-lg md:text-xl text-gray-400 leading-relaxed max-w-lg mt-4 font-serif"
                    >
                        "Atualmente, sua execução clínica é irreparável. Mas tentar dominar a estética da sua vitrine drena uma energia vital da cirurgiã."
                    </motion.p>

                    <div className="mt-8 flex flex-col gap-5 w-full">
                        {[
                            "Carga Operacional Insustentável",
                            "Ruído Estético vs. Alto Valor Percebido",
                            "Diluição Involuntária do Ticket Médio"
                        ].map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.5 + index * 0.1 }}
                                className="flex items-center gap-4 group cursor-pointer"
                            >
                                <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-[#F35E18]/20 transition-colors">
                                    <svg className="text-gray-400 group-hover:text-[#F35E18] w-4 h-4 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <p className="text-sm text-gray-300 font-medium tracking-wide font-sans">{item}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Direita: Bento Box Assimétrico (Caos Visual) */}
                <div className="w-full lg:w-1/2 relative min-h-[400px] mt-12 lg:mt-0 flex justify-center items-center">
                    <motion.div
                        initial={{ opacity: 0, rotate: -15, x: 50 }}
                        whileInView={{ opacity: 1, rotate: -6, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ type: "spring", stiffness: 50, delay: 0.3 }}
                        className="absolute left-4 top-0 w-64 h-72 rounded-3xl border border-white/5 bg-[#141414]/90 backdrop-blur-xl shadow-2xl p-6 hover:rotate-0 hover:z-30 transition-all duration-500 overflow-hidden group"
                    >
                        <div className="w-full h-full opacity-20 bg-cover bg-center rounded-xl absolute inset-0" style={{ backgroundImage: "url('/src/back3.png')" }} />
                        <div className="relative z-10 w-full h-full flex items-center justify-center flex-col opacity-60 group-hover:opacity-100 transition-opacity">
                            <span className="text-4xl filter blur-[1px]">📱</span>
                            <p className="text-gray-500 text-[10px] mt-3 uppercase tracking-widest font-bold text-center font-sans">Templates Genéricos</p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, rotate: 10, y: 50 }}
                        whileInView={{ opacity: 1, rotate: 3, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ type: "spring", stiffness: 50, delay: 0.5 }}
                        className="absolute right-4 bottom-4 w-72 h-44 rounded-2xl border border-[#F35E18]/20 bg-[#0A0A0A]/80 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] p-6 hover:-translate-y-2 hover:rotate-0 transition-all duration-500 z-20 flex flex-col justify-end"
                    >
                        <div className="w-12 h-1 bg-gradient-to-r from-[#F35E18] to-transparent rounded-full mb-4" />
                        <h3 className="text-white text-lg font-bold mb-2 font-sans">Síndrome do Amador</h3>
                        <p className="text-gray-400 text-xs leading-relaxed font-sans">Quando a entrega médica de excelência divide tela com design amador e reels sem direção.</p>
                    </motion.div>

                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-[#F35E18]/10 blur-[100px] z-0 rounded-full animate-pulse" />
                </div>
            </div>
        </section>
    );
}
