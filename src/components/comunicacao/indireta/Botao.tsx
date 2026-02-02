
interface BotaoProps {
    text: string
    alterarText(nome: string): void
}

export default function Botao(props: BotaoProps) {
    return (
        <button
            className="defaultbutton"
            onClick={() => {
                props.alterarText(props.text)
        }}>
            {props.text}
        </button>
    )
}