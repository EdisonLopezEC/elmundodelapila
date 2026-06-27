import { login } from './actions'
import { Lock, Mail } from 'lucide-react'
import Link from 'next/link'

export default async function LoginPage({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
    const resolvedParams = await searchParams;
    const message = resolvedParams.message as string | undefined;

    return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-background relative overflow-hidden">
            {/* Decorative Elements */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary-500/10 rounded-full blur-3xl pointer-events-none" />

            <Link href="/" className="absolute top-8 left-8 text-sm font-bold opacity-50 hover:opacity-100 transition-opacity flex items-center gap-2">
                &larr; Volver al Inicio
            </Link>

            <div className="glass w-full max-w-md p-10 rounded-3xl z-10 border border-foreground/5 shadow-2xl">
                <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-foreground text-background rounded-full flex items-center justify-center mx-auto mb-4">
                        <Lock size={32} />
                    </div>
                    <h1 className="text-3xl font-black text-foreground">Acceso</h1>
                    <p className="text-foreground/60 text-sm mt-2">Área exclusiva para personal de la tienda.</p>
                </div>

                <form className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-foreground/80 ml-1">Correo Electrónico</label>
                        <div className="relative">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/40" size={20} />
                            <input
                                id="email"
                                name="email"
                                type="email"
                                required
                                className="w-full bg-white/50 dark:bg-black/50 border border-foreground/10 rounded-2xl py-4 pl-12 pr-4 text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all font-medium"
                                placeholder="ejemplo@elmundodelapila.com"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-bold text-foreground/80 ml-1">Contraseña</label>
                        <div className="relative">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/40" size={20} />
                            <input
                                id="password"
                                name="password"
                                type="password"
                                required
                                className="w-full bg-white/50 dark:bg-black/50 border border-foreground/10 rounded-2xl py-4 pl-12 pr-4 text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all font-medium"
                                placeholder="••••••••"
                            />
                        </div>
                    </div>

                    {message && (
                        <div className="bg-red-500/10 text-red-500 text-sm font-bold p-4 rounded-xl text-center border border-red-500/20">
                            {message}
                        </div>
                    )}

                    <button
                        formAction={login}
                        className="w-full bg-gradient-to-r from-primary-500 to-secondary-500 text-white font-bold py-4 rounded-2xl hover:opacity-90 transition-opacity active:scale-[0.98]"
                    >
                        Iniciar Sesión
                    </button>
                </form>
            </div>
        </div>
    )
}
