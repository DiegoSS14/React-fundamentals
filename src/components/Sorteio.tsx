'use client'

import { useEffect, useState } from "react"

export default function Sorteio() {
    const [number, setNumber] = useState(0)
    const [isSorteando, setIsSorteando] = useState(true)

    useEffect(() => {
        const intervalo = setInterval(() => {
            setNumber(Math.round(Math.random() * 100))
        }, 50)

        const timer = setTimeout(() => {
            clearInterval(intervalo)
            setIsSorteando(false)
        }, 2000)
    }, [])

    return (
        <div className="flex flex-col gap-2 items-center">
            <h1>{isSorteando ? "Sorteando..." : "O número sorteado foi..."}</h1>
            <h1 className="text-7xl font-bold text-amber-500">{
                number
            }</h1>
        </div>
    )
}