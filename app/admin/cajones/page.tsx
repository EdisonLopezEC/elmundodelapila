import { createClient } from '@/utils/supabase/server'
import { LayoutGrid, CheckCircle2, Lock } from 'lucide-react'

export const revalidate = 0;

export default async function CajonesPage() {
    const supabase = await createClient()

    // Fetch drawers and their current active repairs
    const { data: slots, error } = await supabase
        .from('drawer_slots')
        .select(`
      *,
      repairs(id, tracking_code, client_name, status)
    `)
        .order('drawer_number', { ascending: true })
        .order('slot_letter', { ascending: true })

    if (error || !slots) {
        return <div className="p-8 text-red-500">Error cargando cajones.</div>
    }

    // Group by Drawer Number
    const drawers = Array.from({ length: 30 }, (_, i) => i + 1).map(num => {
        return {
            drawer_number: num,
            slots: slots.filter(s => s.drawer_number === num)
        }
    })

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-6xl mx-auto">
            <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black text-foreground mb-2">Estado de Cajones</h1>
                    <p className="text-foreground/60">Mapa visual de los 30 cajones y sus 60 espacios disponibles (A y B).</p>
                </div>

                <div className="flex gap-4">
                    <div className="flex items-center gap-2 text-sm font-bold text-green-500">
                        <CheckCircle2 size={16} /> Libre
                    </div>
                    <div className="flex items-center gap-2 text-sm font-bold text-red-500">
                        <Lock size={16} /> Ocupado
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6 gap-6">
                {drawers.map((drawer) => (
                    <div key={drawer.drawer_number} className="glass rounded-3xl p-4 border border-foreground/5 shadow-sm bg-white/50 dark:bg-black/50 hover:-translate-y-1 transition-transform">
                        <div className="flex items-center justify-between mb-4 border-b border-foreground/10 pb-2">
                            <span className="font-black text-lg text-foreground/80 flex items-center gap-2">
                                <LayoutGrid size={18} className="text-primary-500" />
                                Cajón {drawer.drawer_number}
                            </span>
                        </div>

                        <div className="space-y-3">
                            {drawer.slots.map(slot => {
                                const activeRepair = slot.repairs?.find((r: any) => r.status !== 'Entregado')

                                return (
                                    <div
                                        key={slot.id}
                                        className={`p-3 rounded-2xl border ${slot.is_occupied
                                                ? 'bg-red-500/10 border-red-500/20 text-red-700 dark:text-red-300'
                                                : 'bg-green-500/10 border-green-500/20 text-green-700 dark:text-green-300'
                                            } transition-colors`}
                                    >
                                        <div className="flex items-center justify-between font-bold mb-1">
                                            <span className="text-lg">Espacio {slot.slot_letter}</span>
                                            {slot.is_occupied ? <Lock size={14} /> : <CheckCircle2 size={14} />}
                                        </div>

                                        {slot.is_occupied && activeRepair ? (
                                            <div className="text-xs truncate">
                                                <span className="font-mono bg-black/10 dark:bg-white/10 px-1 py-0.5 rounded tracking-widest">{activeRepair.tracking_code}</span>
                                                <div className="mt-1 opacity-80 truncate">{activeRepair.client_name}</div>
                                            </div>
                                        ) : (
                                            <div className="text-xs font-semibold opacity-60">Disponible</div>
                                        )}
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
