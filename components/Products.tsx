"use client";

import { motion } from "framer-motion";
import { BatteryFull, Watch, Sparkles, ShoppingBag } from "lucide-react";
import Link from "next/link";

const products = [
    {
        id: "baterias",
        title: "Baterías y Pilas",
        description: "Una amplia gama de baterías para dispositivos electrónicos, desde pilas AA y AAA hasta baterías especializadas para todo tipo de equipos.",
        icon: BatteryFull,
        color: "from-blue-500 to-cyan-400",
        shadow: "shadow-blue-500/20"
    },
    {
        id: "relojeria",
        title: "Relojería",
        description: "Variedad de relojes elegantes y funcionales. Encuentra el accesorio perfecto para complementar tu estilo o un regalo especial.",
        icon: Watch,
        color: "from-amber-500 to-orange-400",
        shadow: "shadow-amber-500/20"
    },
    {
        id: "bisuteria",
        title: "Joyería y Bisutería",
        description: "Agrega estilo a tu look con nuestra cuidadosa selección de joyería y bisutería de moda diseñada para resaltar tu belleza.",
        icon: Sparkles,
        color: "from-pink-500 to-rose-400",
        shadow: "shadow-pink-500/20"
    },
    {
        id: "bazar",
        title: "Artículos de Bazar",
        description: "Explora nuestro bazar y descubre artículos útiles, decorativos y curiosidades para darle un toque especial a tu hogar.",
        icon: ShoppingBag,
        color: "from-emerald-500 to-teal-400",
        shadow: "shadow-emerald-500/20"
    }
];

export function Products() {
    return (
        <section id="productos" className="py-24 bg-background relative z-10">
            <div className="container px-4 mx-auto">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-3xl md:text-5xl font-bold mb-6 text-foreground"
                    >
                        Nuestros <span className="text-gradient">Productos</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-lg text-foreground/70"
                    >
                        En nuestra tienda encontrarás una amplia selección de productos de alta calidad para satisfacer tus necesidades diarias.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {products.map((product, index) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className={`relative group rounded-3xl p-10 glass hover:shadow-2xl ${product.shadow} transition-all duration-300 overflow-hidden border border-foreground/5 bg-background/50 backdrop-blur-xl`}
                        >
                            <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${product.color} opacity-50 group-hover:opacity-100 transition-opacity`} />

                            <div className={`w-16 h-16 rounded-2xl mb-8 flex items-center justify-center bg-gradient-to-br ${product.color} text-white shadow-lg`}>
                                <product.icon size={32} />
                            </div>

                            <h3 className="text-2xl font-bold mb-4 text-foreground group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-primary-600 group-hover:to-secondary-600 transition-colors">
                                {product.title}
                            </h3>

                            <p className="text-foreground/80 leading-relaxed text-sm">
                                {product.description}
                            </p>

                            <Link href="/catalogo" className="mt-8 flex items-center inline-block w-fit text-sm font-bold text-primary-600 group-hover:text-primary-700 transition-colors cursor-pointer">
                                Ver catálogo <span className="ml-2 group-hover:translate-x-2 transition-transform">→</span>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
