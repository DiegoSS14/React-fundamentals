'use client'

import Pagina from "@/components/Pagina";
import { IconAlertCircle, IconAlertCircleFilled, IconArrowDown, IconArrowUp, IconLayersSubtract, IconPlus, IconTextDecrease, IconTrafficCone } from "@tabler/icons-react";
import { useState } from "react";

export default function Contador() {
    const [num, setNum] = useState(0)
    const [increment, setIncrement] = useState<number>(1)
    const [alert, setAlert] = useState(false)

    function decrementCounter() {
        if (num < 0) {
            setAlert(true)
            return
        }
        if((num - increment) < 0) {
            setAlert(true)
            return
        }
        setAlert(false)
        setNum(num - increment)
    }

    function incrementCounter() {
        setAlert(false)
        setNum(num + increment)
    }

    function verifyNumber() {
        
    }

    return (
        <Pagina title="Contador" subtitle="Exercício de incrementar e decrementar em React">
            <section className="relative flex flex-col w-full h-full gap-4 items-center justify-center">
                {alert && (
                    <div className={`
                        absolute top-5 
                        gap-2
                        flex items-center justify-center 
                        px-4 py-2 
                        bg-red-500/20 
                        rounded-md
                        shadow-xl shadow-black/16
                        hover:shadow-md
                        cursor-default
                        reveal transition-all duration-500 ease-in-out opacity-100 hover:translate-y-4
                    `}>
                        <IconAlertCircle />
                        <span className="text-[14px] text-white/80">Mensagem de alterta</span>
                    </div>
                )}
                <article className={`
                    flex items-center justify-center 
                    w-34 h-34
                    outline-1 outline-amber-500
                    rounded-full
                    `}>
                    <h1 className="text-7xl font-semibold text-amber-500">{num}</h1>
                </article>
                <article className="flex gap-3">
                    <button
                        onClick={decrementCounter}
                        className="decrementbutton"
                    >
                        <IconArrowDown />
                    </button>
                    <button
                        onClick={incrementCounter}
                        className="incrementbutton"
                    >
                        <IconArrowUp />
                    </button>
                </article>
                <label>Incrementar a partir de</label>
                <input
                    className="w-16 h-8 outline-1 outline-gray-800 rounded-md"
                    type="number"
                    name="increment"
                    id="increment"
                    placeholder={`${increment}`}
                    value={increment}
                    onChange={e => setIncrement(Number(e.target.value))}
                />
            </section>
        </Pagina>
    )
}