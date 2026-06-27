'use client'

import { useRef } from 'react'

export default function UpdateStatusForm({
    repairId,
    trackingCode,
    drawerSlotId,
    updateAction
}: {
    repairId: string,
    trackingCode: string,
    drawerSlotId: string,
    updateAction: (formData: FormData) => void
}) {
    const formRef = useRef<HTMLFormElement>(null)

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            formRef.current?.requestSubmit()
        }
    }

    return (
        <div className="glass p-6 rounded-3xl border border-primary-500/20 bg-primary-500/5 shadow-lg relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-500 to-secondary-500" />
            <h3 className="font-black text-lg mb-4 flex items-center gap-2">Actualizar Rastro</h3>
            <form ref={formRef} action={updateAction} className="space-y-4">
                <input type="hidden" name="repair_id" value={repairId} />
                <input type="hidden" name="tracking_code" value={trackingCode} />
                <input type="hidden" name="drawer_slot_id" value={drawerSlotId || ''} />

                <div>
                    <select name="status" required className="w-full bg-background border border-foreground/10 rounded-xl py-3 px-4 text-foreground focus:outline-none focus:ring-2 focus:ring-primary-500 font-bold">
                        <option value="En Revisión">En Revisión</option>
                        <option value="Piezas Pedidas">Pendiente de Piezas</option>
                        <option value="En Reparación">En Reparación</option>
                        <option value="Listo">Listo para Entregar</option>
                        <option value="Entregado">Entregado al Cliente</option>
                    </select>
                </div>
                <div>
                    <textarea
                        name="notes"
                        placeholder="Notas adicionales..."
                        rows={2}
                        autoFocus
                        onKeyDown={handleKeyDown}
                        className="w-full bg-background border border-foreground/10 rounded-xl py-3 px-4 text-foreground focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm resize-none"
                    ></textarea>
                </div>
                <button className="w-full bg-primary-500 text-white font-bold py-3 rounded-xl hover:bg-primary-600 transition-colors">
                    Guardar Cambio (Enter)
                </button>
            </form>
        </div>
    )
}
