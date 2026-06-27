import { signout } from '@/app/login/actions'
import { createClient } from '@/utils/supabase/server'
import { LogOut, PackageSearch, PenTool, LayoutDashboard, User, LayoutGrid, Activity } from 'lucide-react'
import Link from 'next/link'
import { redirect } from 'next/navigation'

export default async function AdminLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        redirect('/login')
    }

    return (
        <div className="min-h-screen bg-background flex flex-col md:flex-row">
            {/* Sidebar Navigation */}
            <aside className="w-full md:w-64 glass border-r border-foreground/5 md:min-h-screen p-6 flex flex-col shrink-0 z-10 relative">
                <div className="mb-10">
                    <Link href="/admin" className="font-black text-xl tracking-tighter text-foreground block">
                        SISTEMA <span className="text-primary-500 block">REPARACIONES</span>
                    </Link>
                    <div className="flex items-center gap-2 mt-4 px-3 py-2 bg-foreground/5 rounded-xl border border-foreground/10">
                        <User size={16} className="text-foreground/50" />
                        <span className="text-xs font-bold text-foreground/70 truncate">{user.email}</span>
                    </div>
                </div>

                <nav className="flex-1 space-y-2">
                    <Link href="/admin" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-foreground/5 text-foreground/80 hover:text-foreground font-bold transition-all">
                        <LayoutDashboard size={20} className="text-primary-500" />
                        Panel General
                    </Link>
                    <Link href="/admin/ingreso" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-foreground/5 text-foreground/80 hover:text-foreground font-bold transition-all">
                        <PenTool size={20} className="text-green-500" />
                        Recibir Reloj
                    </Link>
                    <Link href="/admin/buscar" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-foreground/5 text-foreground/80 hover:text-foreground font-bold transition-all">
                        <PackageSearch size={20} className="text-secondary-500" />
                        Buscar y Tracking
                    </Link>
                    <Link href="/admin/cajones" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-foreground/5 text-foreground/80 hover:text-foreground font-bold transition-all">
                        <LayoutGrid size={20} className="text-orange-500" />
                        Ver Cajones
                    </Link>
                    <Link href="/admin/visitas" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-foreground/5 text-foreground/80 hover:text-foreground font-bold transition-all">
                        <Activity size={20} className="text-blue-500" />
                        Metría & Visitas
                    </Link>
                </nav>

                <div className="mt-10 pt-6 border-t border-foreground/5">
                    <form action={signout}>
                        <button className="flex w-full items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-500/10 font-bold transition-all">
                            <LogOut size={20} />
                            Cerrar Sesión
                        </button>
                    </form>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 p-6 lg:p-10 max-w-6xl mx-auto w-full">
                {children}
            </main>
        </div>
    )
}
