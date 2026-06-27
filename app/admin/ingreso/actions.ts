'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

function generateTrackingCode(length = 6) {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
    let result = ''
    for (let i = 0; i < length; i++) {
        result += characters.charAt(Math.floor(Math.random() * characters.length))
    }
    return result
}

export async function receiveWatch(prevState: any, formData: FormData) {
    const supabase = await createClient()

    const clientName = formData.get('client_name') as string
    const damageDescription = formData.get('damage_description') as string

    if (!clientName || !damageDescription) {
        return { error: 'Por favor completa todos los campos.' }
    }

    // 1. Find the first available drawer slot
    const { data: slot, error: slotError } = await supabase
        .from('drawer_slots')
        .select('id, drawer_number, slot_letter')
        .eq('is_occupied', false)
        .order('drawer_number', { ascending: true })
        .order('slot_letter', { ascending: true })
        .limit(1)
        .single()

    if (slotError || !slot) {
        return { error: 'No hay cajones disponibles actualmente.' }
    }

    // 2. Generate tracking code (ensure uniqueness implicitly via DB or loop check, simpler is assume unique for 6 chars)
    const trackingCode = generateTrackingCode()

    // 3. Insert Repair
    const { data: repair, error: repairError } = await supabase
        .from('repairs')
        .insert({
            tracking_code: trackingCode,
            client_name: clientName,
            damage_description: damageDescription,
            drawer_slot_id: slot.id,
            status: 'Recibido'
        })
        .select()
        .single()

    if (repairError || !repair) {
        return { error: 'Error al registrar la reparación.' }
    }

    // 4. Update slot to occupied
    await supabase
        .from('drawer_slots')
        .update({ is_occupied: true })
        .eq('id', slot.id)

    // 5. Insert history
    await supabase
        .from('repair_history')
        .insert({
            repair_id: repair.id,
            status: 'Recibido',
            notes: 'Reloj ingresado al sistema.'
        })

    revalidatePath('/admin')
    revalidatePath('/admin/ingreso')

    return {
        success: true,
        trackingCode: trackingCode,
        drawerInfo: `Cajón ${slot.drawer_number} - Espacio ${slot.slot_letter}`
    }
}
