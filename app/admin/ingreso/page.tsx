'use client'

import { useActionState } from 'react'
import { receiveWatch } from './actions'
import { QrCode, User, Wrench, CheckCircle } from 'lucide-react'

const initialState: any = {
    error: undefined as string | undefined,
    success: false,
    trackingCode: undefined as string | undefined,
    drawerInfo: undefined as string | undefined,
}

export default function IngresoPage() {
    const [state, formAction, pending] = useActionState(receiveWatch, initialState)

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="mb-8">
                <h1 className="text-3xl font-black text-foreground mb-2">Recibir Reloj</h1>
                <p className="text-foreground/60">Registra una nueva reparación. El sistema asignará automáticamente el cajón.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                {/* Formulario de Ingreso */}
                <div className="glass p-8 rounded-3xl border border-foreground/5 shadow-xl bg-white/50 dark:bg-black/50">
                    <form action={formAction} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-foreground/80 ml-1">Nombre del Cliente</label>
                            <div className="relative">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/40" size={20} />
                                <input
                                    name="client_name"
                                    type="text"
                                    required
                                    className="w-full bg-white/50 dark:bg-black/50 border border-foreground/10 rounded-2xl py-4 pl-12 pr-4 text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all font-medium"
                                    placeholder="Ej. Juan Pérez"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-foreground/80 ml-1">Descripción del Daño</label>
                            <div className="relative">
                                <Wrench className="absolute left-4 top-4 text-foreground/40" size={20} />
                                <textarea
                                    name="damage_description"
                                    required
                                    rows={4}
                                    className="w-full bg-white/50 dark:bg-black/50 border border-foreground/10 rounded-2xl py-4 pl-12 pr-4 text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all font-medium resize-none"
                                    placeholder="Ej. Cambio de pila, cristal roto..."
                                ></textarea>
                            </div>
                        </div>

                        {state?.error && (
                            <div className="bg-red-500/10 text-red-500 text-sm font-bold p-4 rounded-xl border border-red-500/20">
                                {state.error}
                            </div>
                        )}

                        <button
                            disabled={pending}
                            className="w-full flex justify-center bg-gradient-to-r from-primary-500 to-secondary-500 text-white font-bold py-4 rounded-2xl hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {pending ? 'Registrando...' : 'Recibir y Asignar Cajón'}
                        </button>
                    </form>
                </div>

                {/* Ticket de Resultado */}
                <div className="h-full">
                    {state?.success ? (
                        <div className="glass h-full p-8 rounded-3xl border-2 border-green-500/30 flex flex-col items-center justify-center text-center bg-green-500/5 relative overflow-hidden animate-in zoom-in-95 duration-300">
                            <div className="absolute top-0 w-full h-2 bg-gradient-to-r from-green-400 to-emerald-500"></div>

                            <div className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mb-6">
                                <CheckCircle size={40} />
                            </div>

                            <h2 className="text-2xl font-black text-foreground mb-2">¡Reloj Ingresado!</h2>
                            <p className="text-foreground/70 mb-8">Entregue el siguiente código al cliente para su rastreo.</p>

                            <div className="w-full space-y-4">
                                <div className="bg-background/50 rounded-2xl p-6 border border-foreground/5">
                                    <div className="text-xs font-bold text-foreground/40 uppercase tracking-widest mb-1 flex items-center justify-center gap-1">
                                        <QrCode size={14} /> Código de Rastreo
                                    </div>
                                    <div className="text-4xl font-black text-primary-500 tracking-widest font-mono">
                                        {state.trackingCode}
                                    </div>
                                </div>

                                <div className="bg-background/50 rounded-2xl p-6 border border-foreground/5">
                                    <div className="text-xs font-bold text-foreground/40 uppercase tracking-widest mb-1">
                                        Ubicación Física
                                    </div>
                                    <div className="text-2xl font-bold text-foreground">
                                        {state.drawerInfo}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="glass h-full p-8 rounded-3xl border border-foreground/5 flex flex-col items-center justify-center text-center opacity-50 bg-white/50 dark:bg-black/50">
                            <QrCode size={64} className="mb-4 text-foreground/20" />
                            <p className="font-bold text-foreground/40">El ticket de ingreso aparecerá aquí.</p>
                        </div>
                    )}
                </div>

            </div>
        </div>
    )
}
