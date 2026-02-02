'use client'
import { useState } from "react"
import Botao from "./Botao"

export default function Valores() {
    const [nome, setNome] = useState('Diego')

    function alterarText(nome: string) {
        setNome(nome)
    }

    return (
        <div className="flex flex-col justify-center items-center gap-6">
            <h1 className="text-6xl font-bold">{nome}</h1>
            <div className="flex gap-3">
                <Botao alterarText={alterarText} text="Maria"/>
                <Botao alterarText={alterarText} text="Jorge"/>
                <Botao alterarText={alterarText} text="João"/>
            </div>
        </div>
    )
}