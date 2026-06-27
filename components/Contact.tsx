"use client";

import { motion } from "framer-motion";
import { Phone, MapPin, Mail, Clock } from "lucide-react";

export function Contact() {
    return (
        <section id="contacto" className="py-24 bg-gray-950 relative z-10 text-background">
            {/* Subdued Background Pattern */}
            <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>

            <div className="container px-4 mx-auto relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
                            ¡Ven y visítanos <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-secondary-400">hoy mismo!</span>
                        </h2>
                        <p className="text-xl text-white/70 mb-12 max-w-lg leading-relaxed">
                            Estamos ubicados en un punto estratégico para tu comodidad. Ven a descubrir todo lo que El Mundo de la Pila tiene para ofrecer.
                        </p>

                        <div className="space-y-8">
                            {[
                                { icon: MapPin, title: "Nuestra Ubicación", desc: "Frente a Mi Caserita, Av. Cevallos 935, Ambato Cevallos y, Tomás Sevilla, 180109 Ambato" },
                                { icon: Phone, title: "WhatsApp / Llámanos", desc: "0983529023", href: "https://wa.me/593983529023" },
                                { icon: Mail, title: "Escríbenos", desc: "elmundodelapilaec@gmail.com" },
                                { icon: Clock, title: "Horarios", desc: "Lunes a Sábado: 9:00 AM - 8:00 PM" },
                            ].map((info, idx) => (
                                <div key={idx} className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center shrink-0 border border-white/5">
                                        <info.icon className="w-6 h-6 text-primary-400" />
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-bold text-white mb-1">{info.title}</h4>
                                        {info.href ? (
                                            <a href={info.href} target="_blank" rel="noopener noreferrer" className="flex items-center text-white/60 hover:text-[#25D366] transition-colors group">
                                                {info.desc}
                                                <svg className="w-4 h-4 ml-2 opacity-50 group-hover:opacity-100 transition-opacity text-[#25D366]" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.298-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.347-.272.297-1.04 1.016-1.04 2.479 0 1.463 1.065 2.876 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" /></svg>
                                            </a>
                                        ) : (
                                            <p className="text-white/60">{info.desc}</p>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="bg-white/5 border border-white/10 p-8 md:p-12 rounded-3xl backdrop-blur-xl relative"
                    >
                        <div className="absolute -top-6 -right-6 w-24 h-24 bg-primary-500 rounded-full blur-[40px] opacity-30"></div>

                        <h3 className="text-2xl font-bold text-white mb-8">Envíanos un mensaje</h3>
                        <form action="https://formsubmit.co/mariagalarzad@gmail.com" method="POST" className="space-y-6">
                            <input type="hidden" name="_subject" value="Nuevo Mensaje de Contacto - El Mundo de la Pila" />
                            <input type="hidden" name="_captcha" value="false" />

                            <div className="space-y-2">
                                <label htmlFor="name" className="text-sm font-medium text-white/90">Nombre completo</label>
                                <input type="text" id="name" name="name" required className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all" placeholder="Tu nombre" />
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="email" className="text-sm font-medium text-white/90">Correo electrónico</label>
                                <input type="email" id="email" name="email" required className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all" placeholder="tu@email.com" />
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="message" className="text-sm font-medium text-white/90">Mensaje</label>
                                <textarea id="message" name="message" required rows={4} className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all resize-none" placeholder="¿En qué te podemos ayudar?"></textarea>
                            </div>
                            <button type="submit" className="w-full py-4 rounded-xl font-bold text-white bg-gradient-to-r from-primary-500 to-secondary-500 hover:opacity-90 transition-opacity shadow-lg shadow-primary-500/25">
                                Enviar Mensaje
                            </button>
                        </form>
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="w-full h-96 md:h-[450px] mt-16 rounded-3xl overflow-hidden border border-white/10 shadow-2xl relative z-20"
                >
                    <iframe
                        width="100%"
                        height="100%"
                        frameBorder="0"
                        scrolling="no"
                        src="https://maps.google.com/maps?q=-1.239503,-78.624701&t=m&z=17&output=embed&iwloc=near&hl=es"
                        style={{ border: 0 }}
                        allowFullScreen={false}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        className="w-full h-full"
                    ></iframe>
                </motion.div>
            </div>
        </section>
    );
}
