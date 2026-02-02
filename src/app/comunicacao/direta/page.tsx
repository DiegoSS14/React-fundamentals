import Valores from "@/components/comunicacao/direta/Valores";
import Pagina from "@/components/Pagina";

export default function Direta() {
    return (
        <Pagina title="Comunicação Direta" subtitle="Exercício de comunicação direta em React">
            <section className="flex flex-col w-full h-full items-center justify-center gap-4">
                <Valores />
                <span
                    className="w-80 text-center"
                >
                    A comunicação é feita de uma forma em que a função fica no componente pai e ele lida com toda a lógica, utilizando o parâmetro "onclick" de um botão normal
                </span>
            </section>
        </Pagina>
    )
}