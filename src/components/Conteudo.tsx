interface ConteudoProps{
    children: any
}

export default function Conteudo(props: ConteudoProps) {

    return (
        <div className={`
            flex flex-col 
            items-start
            flex-1 w-full
            p-6
        `}>
            {props.children}
        </div>
    )
}