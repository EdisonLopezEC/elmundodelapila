"use client";

import { motion } from "framer-motion";
import { Battery, Watch, Diamond, Home } from "lucide-react";
import Image from "next/image";

export function Hero() {
    return (
        <div className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-background">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 w-full h-full z-0">
                <Image
                    src="/images/hero_store.png"
                    alt="Productos El Mundo de la Pila"
                    fill
                    className="object-cover object-center opacity-40"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/30" />
            </div>

            {/* Dynamic Background Elements */}
            <div className="absolute inset-0 w-full h-full overflow-hidden z-0 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary-400/20 rounded-full blur-[100px] animate-float" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-secondary-400/20 rounded-full blur-[120px] animate-float" style={{ animationDelay: "2s" }} />
            </div>

            <div className="container relative z-10 px-4 py-16 mx-auto text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="max-w-4xl mx-auto space-y-8"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-4">
                        <span className="relative flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-primary-500"></span>
                        </span>
                        <span className="text-sm font-medium tracking-wide">Todo lo que necesitas en un solo lugar</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-foreground">
                        Descubre <br />
                        <span className="text-gradient drop-shadow-sm">El Mundo de la Pila</span>
                    </h1>

                    <p className="text-xl md:text-2xl text-foreground/70 max-w-2xl mx-auto font-light leading-relaxed">
                        Tu tienda especializada en baterías, relojería, bisutería y artículos de bazar de alta calidad.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
                        <a
                            href="#productos"
                            className="px-8 py-4 rounded-xl font-bold text-white bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 shadow-xl shadow-primary-500/30 transition-all w-full sm:w-auto hover:scale-105 active:scale-95"
                        >
                            Ver Productos
                        </a>
                        <a
                            href="#contacto"
                            className="px-8 py-4 rounded-xl font-bold text-foreground bg-white/50 border border-foreground/10 hover:bg-white/80 hover:border-foreground/30 shadow-lg transition-all w-full sm:w-auto hover:scale-105 active:scale-95 backdrop-blur-md"
                        >
                            Visítanos Hoy
                        </a>
                    </div>
                </motion.div>

                {/* Feature Highlights */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                    className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mt-20"
                >
                    {[
                        { icon: Battery, label: "Pilas & Baterías", color: "text-blue-500", bg: "bg-blue-500/10" },
                        { icon: Watch, label: "Relojería", color: "text-amber-500", bg: "bg-amber-500/10" },
                        { icon: Diamond, label: "Bisutería", color: "text-pink-500", bg: "bg-pink-500/10" },
                        { icon: Home, label: "Bazar", color: "text-emerald-500", bg: "bg-emerald-500/10" }
                    ].map((feature, idx) => (
                        <div key={idx} className="flex flex-col items-center justify-center p-6 glass rounded-2xl hover:-translate-y-2 transition-transform duration-300">
                            <div className={`p-4 rounded-xl ${feature.bg} ${feature.color} mb-3`}>
                                <feature.icon size={28} />
                            </div>
                            <span className="font-medium text-sm md:text-base">{feature.label}</span>
                        </div>
                    ))}
                </motion.div>
            </div>
        </div>
    );
}
