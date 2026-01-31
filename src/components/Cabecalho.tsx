interface CabecalhoProps{
    children: any
}

export default function Cabecalho(props: CabecalhoProps) {
    return (
        <div className={`
            w-full h-24
            flex px-5 shrink-0
            items-center justify-start
            bg-gray-900
            border-b border-gray-800
            `}>
            {props.children}
        </div>
    )
}