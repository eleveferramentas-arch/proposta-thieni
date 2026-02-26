'use client';

import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";

const navItems = [
    { id: "slide1", label: "Herói (1)" },
    { id: "slide2", label: "Lacuna (2)" },
    { id: "slide3", label: "Padrão Ouro (3)" },
    { id: "slide4", label: "O Arsenal (4)" },
    { id: "slide5", label: "Core (5)" },
    { id: "slide6", label: "Relógio (6)" },
    { id: "slide7", label: "O Acesso (7)" },
];

export function Navbar() {
    const [activeSection, setActiveSection] = useState("slide1");

    useEffect(() => {
        const handleScroll = () => {
            const sections = navItems.map(item => document.getElementById(item.id));
            const scrollPosition = window.scrollY + window.innerHeight / 2;

            for (let i = sections.length - 1; i >= 0; i--) {
                const section = sections[i];
                if (section && section.offsetTop <= scrollPosition) {
                    setActiveSection(section.id);
                    break;
                }
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <motion.nav
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="fixed top-0 right-0 p-6 z-50 hidden lg:flex gap-4"
        >
            {navItems.map((item) => (
                <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={`text-xs font-bold font-sans uppercase tracking-widest px-4 py-2 rounded-full backdrop-blur-md transition-all duration-300 ${activeSection === item.id
                            ? "text-brand-orange bg-black/80 border border-brand-orange/50 shadow-[0_0_15px_rgba(243,94,24,0.2)]"
                            : "text-white/50 hover:text-white bg-black/50 border border-white/10"
                        }`}
                >
                    {item.label}
                </a>
            ))}
        </motion.nav>
    );
}
