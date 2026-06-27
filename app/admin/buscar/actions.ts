'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function fetchRepairDetails(trackingCode: string) {
    const supabase = await createClient()

    // Find the repair
    const { data: repair, error } = await supabase
        .from('repairs')
        .select(`
      *,
      drawer_slot:drawer_slots(*)
    `)
        .eq('tracking_code', trackingCode)
        .single()

    if (error || !repair) {
        return { error: 'No se encontró un reloj con ese código.' }
    }

    // Find history
    const { data: history } = await supabase
        .from('repair_history')
        .select('*')
        .eq('repair_id', repair.id)
        .order('created_at', { ascending: false })

    return { repair, history: history || [] }
}

export async function updateRepairStatus(prevState: any, formData: FormData) {
    const supabase = await createClient()

    const repairId = formData.get('repair_id') as string
    const trackingCode = formData.get('tracking_code') as string
    const newStatus = formData.get('status') as string
    const notes = formData.get('notes') as string
    const drawerSlotId = formData.get('drawer_slot_id') as string

    if (!repairId || !newStatus) return { error: 'Datos incompletos.' }

    // 1. Update main repair status
    const updateData: any = { status: newStatus }
    if (newStatus === 'Entregado') {
        updateData.pick_up_date = new Date().toISOString()
    }

    await supabase
        .from('repairs')
        .update(updateData)
        .eq('id', repairId)

    // 2. Add history record
    const { error: historyError } = await supabase
        .from('repair_history')
        .insert({
            repair_id: repairId,
            status: newStatus,
            notes: notes || ''
        })

    if (historyError) return { error: 'Error al guardar el historial.' }

    // 3. Free up drawer slot if Delivered
    if (newStatus === 'Entregado' && drawerSlotId) {
        await supabase
            .from('drawer_slots')
            .update({ is_occupied: false })
            .eq('id', drawerSlotId)
    }

    revalidatePath('/admin/buscar')

    return { success: true, trackingCode }
}
