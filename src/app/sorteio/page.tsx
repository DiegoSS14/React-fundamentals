import Pagina from "@/components/Pagina";
import Sorteio from "@/components/Sorteio";

export default function Sobre() {
    return (
        <Pagina title="Página sobre" subtitle="Saiba mais sobre o curso">
            <section className="flex w-full h-full items-center justify-center">
                <Sorteio />
            </section>
        </Pagina>
    )
}