"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export function About() {
    return (
        <section id="nosotros" className="py-24 bg-background relative z-10 overflow-hidden">
            {/* Dynamic Background Elements */}
            <div className="absolute inset-0 w-full h-full overflow-hidden z-0 pointer-events-none">
                <div className="absolute top-[20%] right-[-10%] w-[40%] h-[40%] bg-primary-300/10 rounded-full blur-[100px] animate-float" />
                <div className="absolute bottom-[10%] left-[-10%] w-[30%] h-[30%] bg-secondary-300/10 rounded-full blur-[80px] animate-pulse-slow" />
            </div>

            <div className="container px-4 mx-auto relative z-10">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="w-full lg:w-1/2"
                    >
                        <div className="relative">
                            {/* Image representing the store */}
                            <div className="relative aspect-[4/5] object-cover rounded-3xl overflow-hidden shadow-2xl border border-white/10">
                                <Image
                                    src="/images/about_store.png"
                                    alt="Interior de la tienda El Mundo de la Pila"
                                    fill
                                    className="object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-tr from-foreground/60 via-transparent to-transparent z-10" />
                            </div>

                            {/* Decorative floating card */}
                            <div className="absolute -bottom-8 -right-8 glass p-6 rounded-2xl shadow-xl w-64 translate-y-4 hover:translate-y-0 transition-transform duration-300 hidden md:block">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-green-400 to-green-600 flex items-center justify-center text-white shrink-0">
                                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="font-bold text-foreground">Alta Calidad</p>
                                        <p className="text-sm text-foreground/60">Garantizada</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="w-full lg:w-1/2 space-y-8"
                    >
                        <div className="inline-block">
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-secondary-500 font-bold uppercase tracking-wider text-sm flex items-center gap-2">
                                <span className="w-8 h-[2px] bg-primary-500 rounded-full"></span>
                                Sobre Nosotros
                            </span>
                        </div>

                        <h2 className="text-3xl md:text-5xl font-bold text-foreground leading-tight">
                            Un equipo amable listo para <span className="text-gradient font-black">ayudarte</span>
                        </h2>

                        <p className="text-lg text-foreground/70 leading-relaxed">
                            En El Mundo de la Pila, nuestro objetivo es brindarte la mejor atención. Nuestro equipo amable y conocedor está siempre dispuesto a asesorarte para que encuentres exactamente lo que necesitas.
                        </p>

                        <div className="space-y-4 pt-4">
                            {[
                                "Atención personalizada y experta",
                                "Amplia variedad de productos en stock",
                                "Las mejores marcas del mercado",
                                "Soluciones rápidas para tus dispositivos"
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-3">
                                    <div className="w-6 h-6 rounded-full bg-primary-100 flex items-center justify-center shrink-0">
                                        <svg className="w-4 h-4 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                    <span className="font-medium text-foreground/80">{item}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
