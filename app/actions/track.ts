'use server'
import { createClient } from '@/utils/supabase/server'

export async function trackVisit(path: string) {
    try {
        const supabase = await createClient()
        await supabase.from('site_visits').insert([{ path }])
    } catch (error) {
        console.error('Error tracking visit:', error)
    }
}
