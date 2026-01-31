'use client'

import Pagina from "@/components/Pagina";
import { useState } from "react";

export default function Calculadora() {
    const [num1, setNum1] = useState(2)
    const [num2, setNum2] = useState(1)
    const [operation, setOperation] = useState("+")
    const [result, setResult] = useState<number | null>(null)

    function calculate() {
        switch (operation) {
            case '+':
                setResult(num1 + num2)
                break
            case '-':
                setResult(num1 - num2)
                break
            case '*':
                setResult(num1 * num2)
                break
            case '/':
                setResult(num1 / num2)
                break
            default:
                console.log('Valor inválido')
        }
    }

    return (
        <Pagina title="Calculadora" subtitle="Calculadora em React">
            <section className="relative flex flex-col w-full h-full gap-4 items-center justify-center">
                <section className={`
                max-w-64
                gap-4
                flex flex-col items-center justify-center    
                `}>
                    <article className={`
                        flex 
                        items-center justify-center 
                        gap-3
                    `}>
                        <input
                            className="w-full h-12 outline-1 outline-gray-800 rounded-md px-3 text-2xl"
                            type="number"
                            name="increment"
                            id="increment"
                            placeholder={`${num1}`}
                            value={num1}
                            onChange={(e) => setNum1(Number(e.target.value))}
                        />
                        <div className={`
                            w-20
                            flex items-center justify-center
                            text-4xl
                        `}>
                            {operation}
                        </div>
                        <input
                            className="w-full h-12 outline-1 outline-gray-800 rounded-md px-3 text-2xl"
                            type="number"
                            name="increment"
                            id="increment"
                            placeholder={`${num2}`}
                            value={num2}
                            onChange={(e) => setNum2(Number(e.target.value))}
                        />
                    </article>

                    <article className={`
                        w-full
                        flex gap-2
                    `}>
                        <button
                            onClick={(e) => { setOperation("+") }}
                            className={`
                            bg-amber-500
                            w-full h-14 text-3xl
                            rounded-md
                            transition-all duration-500
                            hover:bg-amber-600
                            hover:scale-102
                        `}
                        >+</button>
                        <button
                            onClick={(e) => { setOperation("-") }}
                            className={`
                            bg-amber-500
                            w-full h-14 text-3xl
                            rounded-md
                            transition-all duration-500
                            hover:bg-amber-600
                            hover:scale-102
                        `}
                        >-</button>
                        <button
                            onClick={(e) => { setOperation("*") }}
                            className={`
                            bg-amber-500
                            w-full h-14 text-3xl
                            rounded-md
                            transition-all duration-500
                            hover:bg-amber-600
                            hover:scale-102
                        `}
                        >*</button>
                        <button
                            onClick={(e) => { setOperation("/") }}
                            className={`
                            bg-amber-500
                            w-full h-14 text-3xl
                            rounded-md
                            transition-all duration-500
                            hover:bg-amber-600
                            hover:scale-102
                        `}
                        >/</button>
                    </article>
                    <button
                        onClick={calculate}
                        className={`
                        bg-amber-600
                        flex items-center justify-center
                        w-full h-14 px-6 rounded-md
                        text-[20px] font-semibold
                        transition-all duration-500
                        hover:bg-amber-700
                        hover:scale-102
                    `}
                    >Calcular</button>
                </section>
                {result && (
                    <div>
                        <h1 className={`
                            text-2xl
                        `}
                        >
                            O resultado é <strong>{result.toFixed(2)}</strong>
                        </h1>
                    </div>
                )}
            </section>
        </Pagina>
    )
}