'use client';

import { motion } from "framer-motion";

const steps = [
    {
        num: "1",
        subtitle: "Semana 1-2",
        title: "Diagnóstico\ne Voz",
        desc: "Auditoria profunda do seu perfil construtor de autoridade, elaboração do script persuasivo e definição da persona de luxo.",
        iconClass: "bg-[#141414] border-[#F35E18] shadow-[0_0_15px_rgba(243,94,24,0.3)]",
        cardClass: "bg-[#050505] border-white/5 hover:border-white/20",
        textNumClass: "text-[#F35E18]"
    },
    {
        num: "2",
        subtitle: "Semana 3",
        title: "Captação\nIn Loco",
        desc: "Imersão de 4 horas em Ijuí. Direção de arte, iluminação cinematográfica, gravação de todo o arsenal das próximas semanas.",
        iconClass: "bg-[#141414] border-white/20 group-hover:border-[#F35E18] group-hover:shadow-[0_0_15px_rgba(243,94,24,0.3)] transition-all duration-300",
        cardClass: "bg-[#050505] border-white/5 hover:border-white/20 transition-colors",
        textNumClass: "text-white group-hover:text-[#F35E18] transition-colors"
    },
    {
        num: "3",
        subtitle: "Semana 4-5",
        title: "Pós-Produção\nVitrine",
        desc: "A mágica acontece. Edição dinâmica avançada, color grading de cinema, e alinhamento do grid Instagram.",
        iconClass: "bg-[#141414] border-white/20 group-hover:border-[#F35E18] group-hover:shadow-[0_0_15px_rgba(243,94,24,0.3)] transition-all duration-300",
        cardClass: "bg-[#050505] border-white/5 hover:border-white/20 transition-colors",
        textNumClass: "text-white group-hover:text-[#F35E18] transition-colors"
    },
    {
        num: "4",
        subtitle: "Mês 2 em Diante",
        title: "Distribuição\nPerpétua",
        desc: "Distribuição do conteúdo pronto nas plataformas, gestão de tráfego, coleta de métricas e repetição do ciclo.",
        iconClass: "bg-[#141414] border-white/20 group-hover:border-[#F35E18] group-hover:shadow-[0_0_15px_rgba(243,94,24,0.3)] transition-all duration-300",
        cardClass: "bg-[#F35E18]/10 border-[#F35E18]/30 hover:border-[#F35E18] transition-colors relative overflow-hidden",
        textNumClass: "text-white group-hover:text-[#F35E18] transition-colors",
        isFinal: true
    }
];

export function Slide6Timeline() {
    return (
        <section id="slide6" className="slide relative w-full min-h-screen bg-[#0A0A0A] overflow-hidden flex flex-col justify-center items-center py-24">
            <div className="relative z-20 max-w-7xl w-full px-6 flex flex-col">

                {/* Cabeçalho */}
                <div className="flex flex-col items-center text-center mb-16 md:mb-24">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="px-4 py-1 border border-[#F35E18]/30 rounded-full bg-[#F35E18]/5 backdrop-blur-sm mb-6 inline-block"
                    >
                        <span className="font-sans text-[10px] tracking-[0.3em] font-bold text-[#F35E18] uppercase">
                            A Previsibilidade
                        </span>
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="font-black text-4xl md:text-6xl lg:text-7xl text-white uppercase tracking-tighter leading-[0.95] font-sans"
                    >
                        O Relógio <br />
                        <span className="text-gray-500">Suiço.</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 }}
                        className="italic text-lg md:text-xl text-gray-400 max-w-2xl mt-6 leading-relaxed font-serif"
                    >
                        "Agências amadoras cobram por tempo indeterminado. Nós operamos por etapas cirúrgicas com entregáveis definidos para sua validação."
                    </motion.p>
                </div>

                {/* Timeline Horizontal Area */}
                <div className="relative w-full mt-10">
                    {/* Linha Base */}
                    <div className="hidden md:block absolute top-[28px] left-0 w-full h-[1px] bg-white/10 z-0" />

                    {/* Linha Progresso Animada */}
                    <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 3, ease: "easeOut" }}
                        className="hidden md:block absolute top-[28px] left-0 w-full h-[1px] bg-gradient-to-r from-[#F35E18] via-[#F35E18]/50 to-transparent z-10 origin-left"
                    />

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-4 relative z-20">
                        {steps.map((step, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.4 + idx * 0.4 }}
                                className="flex flex-col relative group"
                            >
                                {/* Ícone Numérico */}
                                <div className={`w-14 h-14 rounded-full border-2 flex items-center justify-center mb-6 z-20 transition-transform group-hover:scale-110 ${step.iconClass}`}>
                                    <span className={`font-sans font-bold ${step.textNumClass}`}>
                                        {step.num}
                                    </span>
                                </div>

                                {/* Linha vertical (mobile) */}
                                <div className="absolute top-14 left-7 w-[1px] h-full bg-white/10 -z-10 md:hidden block" />

                                {/* Card */}
                                <div className={`border rounded-2xl p-6 h-full ${step.cardClass}`}>
                                    {step.isFinal && (
                                        <div className="absolute top-0 right-0 w-32 h-32 bg-[#F35E18]/20 blur-[50px] -z-10" />
                                    )}

                                    <span className={`font-sans text-[10px] font-bold tracking-widest mb-2 block uppercase ${step.isFinal ? 'text-[#F35E18]' : 'text-gray-500'}`}>
                                        {step.subtitle}
                                    </span>

                                    <h3 className="text-xl text-white font-bold mb-3 uppercase tracking-tight whitespace-pre-line font-sans">
                                        {step.title}
                                    </h3>

                                    <p className="italic text-sm text-gray-400 leading-relaxed font-serif">
                                        {step.desc}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
