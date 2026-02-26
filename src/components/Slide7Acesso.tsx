'use client';

import { motion } from "framer-motion";

export function Slide7Acesso() {
    return (
        <section id="slide7" className="slide relative w-full min-h-screen bg-[#050505] overflow-hidden flex flex-col justify-center items-center py-24">
            {/* Bg Gradients */}
            <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_top_right,rgba(243,94,24,0.1)_0%,rgba(5,5,5,0.8)_50%,#050505_100%)] pointer-events-none" />

            <div className="relative z-20 max-w-7xl w-full px-6 flex flex-col lg:flex-row gap-12 lg:gap-24 items-center">
                {/* Lado Esquerdo */}
                <div className="w-full lg:w-1/2 flex flex-col items-center lg:items-start text-center lg:text-left">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="px-5 py-1.5 border border-[#F35E18]/40 rounded-full bg-[#F35E18]/10 backdrop-blur-md mb-8 inline-block shadow-[0_0_20px_rgba(243,94,24,0.15)]"
                    >
                        <span className="font-sans text-[11px] tracking-[0.3em] font-bold text-[#F35E18] uppercase">
                            O Convite Eleve
                        </span>
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="font-black text-5xl md:text-6xl lg:text-7xl text-white uppercase tracking-tighter leading-[0.9] font-sans"
                    >
                        A Decisão <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">
                            Inteligente.
                        </span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 }}
                        className="italic text-xl md:text-2xl text-gray-400 mt-8 mb-10 leading-relaxed max-w-lg font-serif"
                    >
                        "O custo do invisível é incalculável. O valor do Padrão Eleve é o preço de recuperar sua paz operacional enquanto construímos uma máquina de percepção de alto ticket."
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.6 }}
                        className="flex flex-col gap-4 w-full max-w-md"
                    >
                        {[
                            "Estratégia e Posicionamento VIP",
                            "Brand Design e Direção Cinematográfica",
                            "Copywriting e Roteirização Magnética"
                        ].map((item, idx) => (
                            <div key={idx} className="flex items-center gap-4">
                                <svg className="w-5 h-5 text-[#F35E18]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                </svg>
                                <span className="font-sans text-sm text-gray-300 tracking-wide">{item}</span>
                            </div>
                        ))}
                        <div className="flex items-center gap-4 flex-wrap">
                            <svg className="w-5 h-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                            <span className="font-sans text-sm text-gray-500 tracking-wide line-through">Dores de Cabeça Operacionais</span>
                        </div>
                    </motion.div>
                </div>

                {/* Lado Direito: Pricing Card */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8, rotate: -2 }}
                    whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 50, delay: 0.8 }}
                    className="w-full lg:w-1/2 flex justify-center mt-12 lg:mt-0"
                >
                    <div className="relative w-full max-w-md rounded-[2.5rem] bg-gradient-to-b from-[#111111] to-[#0A0A0A] border border-white/10 p-1 lg:p-1.5 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.8)] group overflow-hidden">
                        <div className="w-full h-full bg-[#050505] rounded-[2.2rem] p-8 md:p-12 relative z-10 flex flex-col items-center">

                            <div className="w-full flex justify-center mb-8">
                                <div className="w-16 h-1 bg-gradient-to-r from-transparent via-[#F35E18] to-transparent rounded-full" />
                            </div>

                            <h3 className="font-sans text-white text-sm tracking-[0.4em] uppercase font-bold text-center mb-6">
                                Eleve In Loco
                            </h3>

                            {/* Preço */}
                            <div className="flex items-start justify-center text-white mb-2">
                                <span className="font-sans text-xl md:text-2xl font-bold mt-2 mr-2 text-gray-500">R$</span>
                                <span className="font-sans text-7xl md:text-8xl font-black tracking-tighter">
                                    62.5<span className="text-[#F35E18]">k</span>
                                </span>
                            </div>
                            <span className="font-sans text-xs tracking-widest text-[#F35E18] uppercase font-bold mb-8">
                                Contrato Anual
                            </span>

                            {/* Condições de Pagamento */}
                            <div className="w-full flex flex-col gap-4 mb-10 text-center">
                                <p className="font-sans text-sm text-white font-bold tracking-wide">
                                    12x sem juros de <span className="text-[#F35E18]">R$ 5.208,33</span>
                                </p>

                                <div className="w-full bg-[#111111] rounded-xl p-4 border border-white/5">
                                    <span className="font-sans text-[10px] text-gray-500 uppercase tracking-widest font-bold block mb-2">
                                        Estrutura de Pagamento
                                    </span>
                                    <p className="font-sans text-[11px] text-gray-400 leading-relaxed">
                                        <span className="text-white font-bold block mb-1">Entrada: R$ 15.000,00</span>
                                        Saldo de R$ 47.500,00 programado para pagamento <br />
                                        somente após a primeira entrega.
                                    </p>
                                </div>
                            </div>

                            {/* CTA Button */}
                            <button className="w-full relative px-8 py-5 bg-[#F35E18] hover:bg-white text-white hover:text-[#050505] transition-all duration-300 rounded-full font-bold uppercase tracking-[0.2em] text-xs shadow-[0_0_20px_rgba(243,94,24,0.4)] hover:shadow-[0_0_30px_rgba(255,255,255,0.6)] group/btn overflow-hidden">
                                <span className="relative z-10 flex items-center justify-center gap-3">
                                    Aprovar Proposta
                                    <svg className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                    </svg>
                                </span>
                                <div className="absolute inset-0 -translate-x-[150%] group-hover/btn:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 z-0" />
                            </button>

                            <p className="font-sans text-center text-[9px] text-gray-600 mt-6 uppercase tracking-widest">
                                Proposta válida por 5 dias corridos.
                            </p>
                        </div>

                        <div className="absolute inset-0 bg-gradient-to-tr from-[#F35E18]/0 via-[#F35E18]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none z-20" />
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
