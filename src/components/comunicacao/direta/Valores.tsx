'use client'
import { useState } from "react"

export default function Valores() {
    const [nome, setNome] = useState('Diego')

    return (
        <div className="flex flex-col justify-center items-center gap-6">
            <h1 className="text-6xl font-bold">{nome}</h1>
            <div className="flex gap-3">
                <button className="defaultbutton" onClick={() => {setNome('Maria')}}>Maria</button>
                <button className="defaultbutton" onClick={() => {setNome('Jorge')}}>Jorge</button>
                <button className="defaultbutton" onClick={() => {setNome('João')}}>João</button>
            </div>
        </div>
    )
}