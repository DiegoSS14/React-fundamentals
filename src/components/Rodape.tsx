type RodapeProps = {
    marca: string
    texto: string
}

export default function Rodape({marca, texto}: RodapeProps) {
    return (
        <div className={`
            w-full h-16
            flex items-center justify-between shrink-0
            px-4
            border-t border-gray-800
        `}>
            <h1 className="font-semibold text-[16px]">{marca}</h1>
            <span className="text-[14px]">{texto}</span>
        </div>
    )
}