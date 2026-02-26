'use client';

import { motion } from "framer-motion";

const services = [
    {
        title: "Estratégia (O Mapa de Voo)",
        desc: "Análise cirúrgica do seu posicionamento, definindo o arquétipo psíquico e a voz que vão guiar sua marca nos próximos 12 meses.",
        icon: "M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
    },
    {
        title: "Copywriting (A Voz da Mentora)",
        desc: "Textos, roteiros de Reels e legendas estruturados para educar o paciente de forma majestosa e ancorar o alto valor da sua agenda.",
        icon: "M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
    },
    {
        title: "Design High-End (O Vitrinismo)",
        desc: "Fim dos templates genéricos. Implementação de portfólio luxuoso com grid inteligente, paletas escuras e a sofisticação que seu ticket exige.",
        icon: "M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
    },
    {
        title: "Gestão Multicanal (A Máquina)",
        desc: "Nós operamos a distribuição orgânica e paga. Você entra apenas com a especialidade técnica e a gravação; todo o fardo analítico fica conosco.",
        icon: "M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
    }
];

export function Slide4Arsenal() {
    return (
        <section id="slide4" className="slide relative bg-[#050505] flex flex-col md:flex-row py-24 px-6 lg:px-24 overflow-hidden">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-[radial-gradient(circle_at_top_right,rgba(243,94,24,0.05)_0%,transparent_50%)] pointer-events-none" />

            {/* Sticky Menu */}
            <div className="w-full md:w-1/3 relative z-10 flex flex-col pt-12 md:pb-24">
                <div className="sticky top-32">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="px-4 py-1 border border-white/20 rounded-full bg-white/5 backdrop-blur-sm self-start inline-block mb-6"
                    >
                        <span className="text-[10px] tracking-widest text-white uppercase font-sans">A Solução</span>
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="font-black text-5xl lg:text-7xl text-white uppercase tracking-tighter leading-[0.9] font-sans"
                    >
                        O Arsenal <br />
                        <span className="text-[#F35E18]">Eleve.</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 }}
                        className="italic text-lg text-gray-500 mt-6 max-w-sm font-serif"
                    >
                        "A central de comando da sua marca. Uma estrutura de agência inteira, operando nos bastidores da sua clínica."
                    </motion.p>
                </div>
            </div>

            {/* Serviços Cards */}
            <div className="w-full md:w-2/3 mt-16 md:mt-0 relative z-10 lg:pl-20 flex flex-col gap-8 pt-12 pb-24">
                {services.map((srv, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6, delay: idx * 0.15 }}
                        className="p-8 md:p-12 rounded-[2rem] bg-[#0A0A0A] border border-white/5 hover:border-[#F35E18]/30 transition-all duration-500 group relative overflow-hidden shadow-2xl hover:-translate-y-2 cursor-pointer"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-[#F35E18]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                        <svg className="text-[#F35E18] w-10 h-10 mb-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d={srv.icon} />
                        </svg>

                        <h3 className="text-2xl text-white font-bold uppercase tracking-tight mb-3 font-sans">
                            {srv.title}
                        </h3>

                        <p className="text-gray-400 text-lg italic leading-relaxed font-serif">
                            {srv.desc}
                        </p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
