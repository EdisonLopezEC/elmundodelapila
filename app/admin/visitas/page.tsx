import { createClient } from '@/utils/supabase/server'
import { Activity, Users, Calendar, TrendingUp, Link as LinkIcon } from 'lucide-react'

export const revalidate = 0;

export default async function VisitasPage() {
    const supabase = await createClient()

    const { data: visits } = await supabase
        .from('site_visits')
        .select('*')
        .order('created_at', { ascending: false })

    const visitsArray = visits || []

    // Quick statistics
    const now = new Date()
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000)

    const totalVisits = visitsArray.length
    const todayVisits = visitsArray.filter(v => new Date(v.created_at) >= today).length
    const weekVisits = visitsArray.filter(v => new Date(v.created_at) >= weekAgo).length

    // Most popular routes calculation
    const routeCounts: Record<string, number> = {}
    visitsArray.forEach(v => {
        routeCounts[v.path] = (routeCounts[v.path] || 0) + 1
    })
    const popularRoutes = Object.entries(routeCounts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5)

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-6xl mx-auto space-y-8">
            <div>
                <h1 className="text-3xl font-black text-foreground mb-2">Tráfico del Sitio URL</h1>
                <p className="text-foreground/60">Monitorea y analiza los visitantes de tu tienda web pública.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="glass p-6 rounded-3xl border border-foreground/5 shadow-xl bg-white/50 dark:bg-black/50">
                    <div className="w-12 h-12 bg-blue-500/10 text-blue-500 rounded-2xl flex items-center justify-center mb-4">
                        <Users size={24} />
                    </div>
                    <h3 className="text-sm font-bold text-foreground/60 uppercase tracking-wider mb-1">Visitas Históricas</h3>
                    <p className="text-4xl font-black text-foreground">{totalVisits}</p>
                </div>

                <div className="glass p-6 rounded-3xl border border-foreground/5 shadow-xl bg-white/50 dark:bg-black/50">
                    <div className="w-12 h-12 bg-green-500/10 text-green-500 rounded-2xl flex items-center justify-center mb-4">
                        <Activity size={24} />
                    </div>
                    <h3 className="text-sm font-bold text-foreground/60 uppercase tracking-wider mb-1">Visitas Hoy</h3>
                    <p className="text-4xl font-black text-foreground">{todayVisits}</p>
                </div>

                <div className="glass p-6 rounded-3xl border border-foreground/5 shadow-xl bg-white/50 dark:bg-black/50">
                    <div className="w-12 h-12 bg-amber-500/10 text-amber-500 rounded-2xl flex items-center justify-center mb-4">
                        <Calendar size={24} />
                    </div>
                    <h3 className="text-sm font-bold text-foreground/60 uppercase tracking-wider mb-1">Últimos 7 Días</h3>
                    <p className="text-4xl font-black text-foreground">{weekVisits}</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Rutas más populares */}
                <div className="glass rounded-3xl border border-foreground/5 shadow-lg bg-white/50 dark:bg-black/50 overflow-hidden">
                    <div className="p-6 border-b border-foreground/5">
                        <h2 className="text-xl font-black text-foreground flex items-center gap-2">
                            <TrendingUp className="text-primary-500" size={24} />
                            Rutas más Vistas
                        </h2>
                    </div>
                    <div className="p-0">
                        {popularRoutes.length > 0 ? (
                            <table className="w-full text-left border-collapse">
                                <thead className="bg-foreground/5 text-xs uppercase tracking-wider text-foreground/50 border-b border-foreground/10">
                                    <tr>
                                        <th className="p-4 font-bold">Ruta / Página</th>
                                        <th className="p-4 font-bold text-right">Contador</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-foreground/5 text-sm">
                                    {popularRoutes.map(([path, count]) => (
                                        <tr key={path} className="hover:bg-foreground/5 transition-colors">
                                            <td className="p-4 font-mono font-medium flex items-center gap-2">
                                                <LinkIcon size={14} className="text-foreground/40" />
                                                {path}
                                            </td>
                                            <td className="p-4 text-right font-black text-primary-500">{count}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        ) : (
                            <div className="p-8 text-center text-foreground/50">Aún no hay visitas registradas.</div>
                        )}
                    </div>
                </div>

                {/* Últimos registros (Log) */}
                <div className="glass rounded-3xl border border-foreground/5 shadow-lg bg-white/50 dark:bg-black/50 overflow-hidden">
                    <div className="p-6 border-b border-foreground/5 flex justify-between items-center">
                        <h2 className="text-xl font-black text-foreground">Registro Reciente</h2>
                        <span className="text-xs font-bold px-3 py-1 bg-foreground/10 rounded-full">{visitsArray.slice(0, 10).length} últimos eventos</span>
                    </div>
                    <div className="p-0">
                        {visitsArray.length > 0 ? (
                            <div className="divide-y divide-foreground/5">
                                {visitsArray.slice(0, 10).map(v => (
                                    <div key={v.id} className="p-4 flex items-center justify-between hover:bg-foreground/5 transition-colors">
                                        <div className="font-mono text-sm font-medium">{v.path}</div>
                                        <div className="text-xs font-bold text-foreground/50">{new Date(v.created_at).toLocaleString()}</div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="p-8 text-center text-foreground/50">Esperando tráfico...</div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}
