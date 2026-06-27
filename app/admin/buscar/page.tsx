import { fetchRepairDetails, updateRepairStatus } from './actions'
import { QrCode, Search, User, Wrench, Clock, Box, FileText, CheckCircle2 } from 'lucide-react'
import { redirect } from 'next/navigation'
import UpdateStatusForm from './UpdateStatusForm'

export const revalidate = 0;

export default async function BuscarPage({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
    const resolvedParams = await searchParams;
    const code = resolvedParams.code as string | undefined;

    let result = null
    if (code) {
        result = await fetchRepairDetails(code.toUpperCase())
    }

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-4xl mx-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-black text-foreground mb-2">Buscar y Tracking</h1>
                <p className="text-foreground/60">Ingresa el código de rastreo para ver el estado y añadir novedades.</p>
            </div>

            {/* Buscador */}
            <div className="glass p-6 rounded-3xl border border-foreground/5 shadow-xl bg-white/50 dark:bg-black/50 mb-8">
                <form action="/admin/buscar" className="flex flex-col sm:flex-row gap-4">
                    <div className="relative flex-1">
                        <QrCode className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/40" size={24} />
                        <input
                            name="code"
                            type="text"
                            required
                            defaultValue={code}
                            className="w-full bg-background border border-foreground/10 rounded-2xl py-4 pl-14 pr-4 text-xl tracking-widest font-mono text-foreground placeholder:text-foreground/30 uppercase focus:outline-none focus:ring-2 focus:ring-secondary-500 transition-all font-bold text-center sm:text-left"
                            placeholder="Ej. AX98FT"
                            maxLength={6}
                        />
                    </div>
                    <button className="bg-foreground text-background font-bold px-8 py-4 rounded-2xl hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
                        <Search size={20} />
                        Buscar
                    </button>
                </form>
            </div>

            {result?.error && (
                <div className="bg-red-500/10 text-red-500 text-center font-bold p-8 rounded-3xl border border-red-500/20">
                    {result.error}
                </div>
            )}

            {result?.repair && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Detalles Principales */}
                    {/* Detalles Principales */}
                    <div className="lg:col-span-1 space-y-6">
                        {/* Actualizar Estado */}
                        {result.repair.status !== 'Entregado' && (
                            <UpdateStatusForm
                                repairId={result.repair.id}
                                trackingCode={result.repair.tracking_code}
                                drawerSlotId={result.repair.drawer_slot_id}
                                updateAction={async (formData: FormData) => {
                                    'use server'
                                    await updateRepairStatus(null, formData)
                                    redirect(`/admin/buscar?code=${result.repair.tracking_code}`)
                                }}
                            />
                        )}

                        <div className="glass p-6 rounded-3xl border border-foreground/5 bg-white/50 dark:bg-black/50 shadow-lg">
                            <h3 className="font-black text-lg mb-6 flex items-center gap-2 border-b border-foreground/10 pb-4">
                                Información
                            </h3>

                            <div className="space-y-4">
                                <div>
                                    <div className="text-xs font-bold text-foreground/50 uppercase tracking-widest mb-1 flex items-center gap-1"><QrCode size={14} /> Código</div>
                                    <div className="text-2xl font-mono font-black text-primary-500">{result.repair.tracking_code}</div>
                                </div>

                                <div>
                                    <div className="text-xs font-bold text-foreground/50 uppercase tracking-widest mb-1 flex items-center gap-1"><User size={14} /> Cliente</div>
                                    <div className="font-bold text-foreground">{result.repair.client_name}</div>
                                </div>

                                <div>
                                    <div className="text-xs font-bold text-foreground/50 uppercase tracking-widest mb-1 flex items-center gap-1"><Wrench size={14} /> Daño Reportado</div>
                                    <div className="text-foreground/80 text-sm leading-relaxed">{result.repair.damage_description}</div>
                                </div>

                                <div>
                                    <div className="text-xs font-bold text-foreground/50 uppercase tracking-widest mb-1 flex items-center gap-1"><Box size={14} /> Ubicación Física</div>
                                    <div className="inline-block bg-primary-500/10 text-primary-600 font-bold px-3 py-1 rounded-lg">
                                        {result.repair.drawer_slot ? `Cajón ${result.repair.drawer_slot.drawer_number} - ${result.repair.drawer_slot.slot_letter}` : 'Entregado / Sin Cajón'}
                                    </div>
                                </div>

                                <div>
                                    <div className="text-xs font-bold text-foreground/50 uppercase tracking-widest mb-1 flex items-center gap-1"><Clock size={14} /> Ingreso</div>
                                    <div className="text-sm font-medium text-foreground/80">
                                        {new Date(result.repair.drop_off_date).toLocaleString()}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Timeline de Tracking */}
                    <div className="lg:col-span-2">
                        <div className="glass p-8 rounded-3xl border border-foreground/5 bg-white/50 dark:bg-black/50 shadow-lg h-full">
                            <h3 className="font-black text-2xl mb-8 border-b border-foreground/10 pb-4">
                                Historial (Tracking)
                            </h3>

                            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-foreground/10 before:to-transparent">
                                {result.history?.map((item: any, idx: number) => {
                                    const isFirst = idx === 0;
                                    const isDelivered = item.status === 'Entregado';

                                    return (
                                        <div key={item.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                                            {/* Icon */}
                                            <div className={`flex items-center justify-center w-10 h-10 rounded-full border-4 border-background bg-foreground shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 ${isFirst ? (isDelivered ? 'bg-green-500 text-white' : 'bg-primary-500 text-white') : 'bg-foreground/20 text-foreground'} z-10`}>
                                                {isDelivered ? <CheckCircle2 size={16} /> : <FileText size={16} />}
                                            </div>

                                            {/* Card */}
                                            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass p-5 rounded-2xl border border-foreground/5 shadow-sm">
                                                <div className="flex flex-col mb-1">
                                                    <span className={`font-black text-lg ${isFirst ? 'text-primary-500' : 'text-foreground'}`}>{item.status}</span>
                                                    <span className="text-xs font-bold text-foreground/40">{new Date(item.created_at).toLocaleString()}</span>
                                                </div>
                                                {item.notes && (
                                                    <p className="text-sm text-foreground/70 mt-2 leading-relaxed bg-black/5 dark:bg-white/5 p-3 rounded-xl">
                                                        {item.notes}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
