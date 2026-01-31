import Pagina from "@/components/Pagina";
import { IconBrandReact } from "@tabler/icons-react";

export default function Home() {
  return (
    <Pagina title="Página Home" subtitle="A sua página inicial">
      <section className="flex flex-col w-full h-full gap-1 items-center justify-center">
        <IconBrandReact size={180} stroke={1} color="#6a7282"/>
        <h1 className="text-4xl font-semibold text-gray-500">Fundamentos de React</h1>
        <p className="text-gray-500">Exercícios demonstrando fundamentos de React</p>
      </section>
    </Pagina>
  );
}