import { createClient } from '@/utils/supabase/server'
import { Activity, Clock, CheckCircle2, Box, PenTool, PackageSearch, AlertCircle } from 'lucide-react'
import PendingRepairsTable from './PendingRepairsTable'

export const revalidate = 0;

export default async function AdminDashboard() {
    const supabase = await createClient()

    // Fetch summary stats
    const { count: totalRepairs } = await supabase
        .from('repairs')
        .select('*', { count: 'exact', head: true })

    // Fetch pending repairs list ordered by oldest first
    const { data: pendingRepairsList, count: pendingRepairsCount } = await supabase
        .from('repairs')
        .select('*, drawer_slot:drawer_slots(*)', { count: 'exact' })
        .neq('status', 'Entregado')
        .order('drop_off_date', { ascending: true })

    const { count: emptySlots } = await supabase
        .from('drawer_slots')
        .select('*', { count: 'exact', head: true })
        .eq('is_occupied', false)

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div>
                <h1 className="text-3xl font-black text-foreground mb-2">Resumen General</h1>
                <p className="text-foreground/60">Bienvenido al sistema de rastreo de reparaciones de relojería.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="glass p-6 rounded-3xl border border-foreground/5 hover:shadow-xl transition-all h-full bg-white/50 dark:bg-black/50">
                    <div className="w-12 h-12 bg-blue-500/10 text-blue-500 rounded-2xl flex items-center justify-center mb-4">
                        <Activity size={24} />
                    </div>
                    <h3 className="text-sm font-bold text-foreground/60 uppercase tracking-wider mb-1">Total Reparaciones</h3>
                    <p className="text-4xl font-black text-foreground">{totalRepairs || 0}</p>
                </div>

                <div className="glass p-6 rounded-3xl border border-foreground/5 hover:shadow-xl transition-all h-full bg-white/50 dark:bg-black/50">
                    <div className="w-12 h-12 bg-orange-500/10 text-orange-500 rounded-2xl flex items-center justify-center mb-4">
                        <Clock size={24} />
                    </div>
                    <h3 className="text-sm font-bold text-foreground/60 uppercase tracking-wider mb-1">En Taller</h3>
                    <p className="text-4xl font-black text-foreground">{pendingRepairsCount || 0}</p>
                </div>

                <div className="glass p-6 rounded-3xl border border-foreground/5 hover:shadow-xl transition-all h-full bg-white/50 dark:bg-black/50">
                    <div className="w-12 h-12 bg-primary-500/10 text-primary-500 rounded-2xl flex items-center justify-center mb-4">
                        <Box size={24} />
                    </div>
                    <h3 className="text-sm font-bold text-foreground/60 uppercase tracking-wider mb-1">Cajones Libres</h3>
                    <p className="text-4xl font-black text-foreground">{emptySlots || 0} <span className="text-lg text-foreground/40 font-medium">/ 60</span></p>
                </div>

                <div className="glass p-6 rounded-3xl border border-foreground/5 hover:shadow-xl transition-all h-full bg-white/50 dark:bg-black/50">
                    <div className="w-12 h-12 bg-green-500/10 text-green-500 rounded-2xl flex items-center justify-center mb-4">
                        <CheckCircle2 size={24} />
                    </div>
                    <h3 className="text-sm font-bold text-foreground/60 uppercase tracking-wider mb-1">Entregados</h3>
                    <p className="text-4xl font-black text-foreground">{(totalRepairs || 0) - (pendingRepairsCount || 0)}</p>
                </div>
            </div>

            {/* Tareas Pendientes (Prioridad) */}
            <div className="glass rounded-3xl border border-amber-500/20 shadow-lg bg-white/50 dark:bg-black/50 overflow-hidden">
                <div className="p-6 border-b border-foreground/5 flex items-center justify-between bg-amber-500/5">
                    <div>
                        <h2 className="text-xl font-black text-foreground flex items-center gap-2">
                            <AlertCircle className="text-amber-500" size={24} />
                            Fila de Reparaciones (Prioridad)
                        </h2>
                        <p className="text-sm text-foreground/60 mt-1">
                            Relojes ordenados por antigüedad. Atiende primero a los de arriba. Da clic para actualizar rápidamente su estado.
                        </p>
                    </div>
                </div>

                <PendingRepairsTable initialData={pendingRepairsList || []} />
            </div>

            <div className="glass rounded-3xl border border-foreground/5 p-8 bg-white/50 dark:bg-black/50">
                <h2 className="text-xl font-bold text-foreground mb-6">Guía Rápida</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                        <h3 className="font-bold flex items-center gap-2 mb-2 text-green-500"><PenTool size={18} />1. Recibir un Reloj</h3>
                        <p className="text-sm text-foreground/70 leading-relaxed">
                            Ve a "Recibir Reloj" en el menú lateral. Llena los datos del cliente y el daño. El sistema te asignará un cajón libre automáticamente y te dará el código de rastreo.
                        </p>
                    </div>
                    <div>
                        <h3 className="font-bold flex items-center gap-2 mb-2 text-secondary-500"><PackageSearch size={18} />2. Actualizar Estado</h3>
                        <p className="text-sm text-foreground/70 leading-relaxed">
                            Usa el código en "Buscar y Tracking" para añadir novedades (ej. reparado, en espera de repuesto). Esto guarda el historial completo. Al finalizar, marca como Entregado para liberar el cajón.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}
