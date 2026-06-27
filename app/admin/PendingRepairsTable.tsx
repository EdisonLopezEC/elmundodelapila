'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, CheckCircle2, Search } from 'lucide-react'

export default function PendingRepairsTable({ initialData }: { initialData: any[] }) {
    const [searchTerm, setSearchTerm] = useState('')

    const filteredData = initialData.filter(repair => {
        const searchLower = searchTerm.toLowerCase()
        const matchCode = repair.tracking_code?.toLowerCase().includes(searchLower)
        const matchName = repair.client_name?.toLowerCase().includes(searchLower)
        return matchCode || matchName
    })

    return (
        <div>
            {/* Barra de Búsqueda Integrada */}
            <div className="p-4 border-b border-foreground/5 bg-background/20">
                <div className="relative max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground/40" size={18} />
                    <input
                        type="text"
                        placeholder="Buscar por código o nombre del cliente..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-background border border-foreground/10 rounded-xl py-2 pl-10 pr-4 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all font-medium"
                    />
                </div>
            </div>

            <div className="overflow-x-auto">
                {filteredData && filteredData.length > 0 ? (
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-foreground/5 text-xs uppercase tracking-wider text-foreground/50 border-b border-foreground/10">
                                <th className="p-4 font-bold">Código</th>
                                <th className="p-4 font-bold">Cliente / Daño</th>
                                <th className="p-4 font-bold">Estado actual</th>
                                <th className="p-4 font-bold">Ubicación</th>
                                <th className="p-4 font-bold">Tiempo en taller</th>
                                <th className="p-4 font-bold text-right">Acción</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-foreground/5 text-sm">
                            {filteredData.map((repair) => {
                                const dropOff = new Date(repair.drop_off_date);
                                const daysInShop = Math.floor((new Date().getTime() - dropOff.getTime()) / (1000 * 3600 * 24));

                                return (
                                    <tr key={repair.id} className="hover:bg-foreground/5 transition-colors group">
                                        <td className="p-4 font-mono font-black text-primary-500">{repair.tracking_code}</td>
                                        <td className="p-4">
                                            <div className="font-bold text-foreground">{repair.client_name}</div>
                                            <div className="text-foreground/60 truncate max-w-[250px]" title={repair.damage_description}>{repair.damage_description}</div>
                                        </td>
                                        <td className="p-4">
                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-500/10 text-amber-600 dark:text-amber-400">
                                                {repair.status}
                                            </span>
                                        </td>
                                        <td className="p-4 font-medium text-foreground/80">
                                            {repair.drawer_slot ? `Cajón ${repair.drawer_slot.drawer_number}-${repair.drawer_slot.slot_letter}` : 'Sin Asignar'}
                                        </td>
                                        <td className="p-4">
                                            <span className={`font-bold ${daysInShop > 5 ? 'text-red-500' : 'text-foreground/70'}`}>
                                                {daysInShop === 0 ? 'Hoy' : `${daysInShop} día(s)`}
                                            </span>
                                        </td>
                                        <td className="p-4 text-right">
                                            <Link
                                                href={`/admin/buscar?code=${repair.tracking_code}`}
                                                className="inline-flex items-center justify-center px-4 py-2 bg-foreground text-background font-bold text-xs rounded-xl hover:opacity-80 transition-opacity"
                                            >
                                                Actualizar <ArrowRight size={14} className="ml-1" />
                                            </Link>
                                        </td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                ) : (
                    <div className="p-12 text-center text-foreground/50">
                        {initialData.length === 0 ? (
                            <>
                                <CheckCircle2 size={48} className="mx-auto mb-4 text-green-500/50" />
                                <p className="font-bold text-lg">¡Excelente trabajo!</p>
                                <p>No hay relojes pendientes de reparación en este momento.</p>
                            </>
                        ) : (
                            <>
                                <Search size={48} className="mx-auto mb-4 text-foreground/20" />
                                <p className="font-bold text-lg">No hay coincidencias</p>
                                <p>Ningún reloj coincide con la búsqueda actual.</p>
                            </>
                        )}
                    </div>
                )}
            </div>
        </div>
    )
}
