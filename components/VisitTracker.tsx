'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import { trackVisit } from '@/app/actions/track'

export function VisitTracker() {
    const pathname = usePathname()
    const trackedPaths = useRef<Set<string>>(new Set())

    useEffect(() => {
        // Evita contar si es una ruta administrativa, estamos protegiendo las estadísticas reales
        if (!pathname.startsWith('/admin')) {
            // Prevención de envíos múltiples en modo dev estricto o navegaciones rápidas en la misma sesión
            if (!trackedPaths.current.has(pathname)) {
                trackedPaths.current.add(pathname)
                trackVisit(pathname)
            }
        }
    }, [pathname])

    return null
}
