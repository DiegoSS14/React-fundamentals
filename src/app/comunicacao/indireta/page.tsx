import Valores from "@/components/comunicacao/indireta/Valores";
import Pagina from "@/components/Pagina";

export default function Indireta() {
    return (
        <Pagina title="Comunicação Indireta" subtitle="Exercício de comunicação indireta em React">
            <section className="flex flex-col w-full h-full items-center justify-center gap-4">
                <Valores />
                <span
                    className="w-80 text-center"
                >
                    A comunicação é feita de uma forma em que a função é passada como parâmetro para o botão e ele lida com a informação
                </span>
            </section>
        </Pagina>
    )
}