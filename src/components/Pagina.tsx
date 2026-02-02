import Cabecalho from "@/components/Cabecalho";
import Conteudo from "@/components/Conteudo";
import Rodape from "@/components/Rodape";
import { IconArrowDown, IconArrowUp, IconBuilding, IconCode, IconHome, IconNumber } from "@tabler/icons-react";
import AreaLateral from "./AreaLateral";
import LinkMenu from "./LinkMenu";
import Logo from "./Logo";
import Menu from "./Menu";

interface PaginaProps {
    title: string
    subtitle: string
    children: any
}

export default function Pagina(props: PaginaProps) {

    function renderTitle(title: string, subtitle: string) {
        return (
            <div className="flex flex-col">
                <h1 className="font-semibold text-[20px]">{title}</h1>
                <h2 className="">{subtitle}</h2>
            </div>
        )
    }

    return (
        <main className="flex min-h-screen bg-linear-to-b from-black to-gray-900">
            <AreaLateral>
                <Logo/>
                <Menu title="Contador">
                    <LinkMenu title='Sorteio' link='/sorteio' icon={<IconBuilding size={22}/>}/>
                    <LinkMenu title='Home' icon={<IconHome size={22}/>} />
                </Menu>
                <Menu title="Estados">
                    <LinkMenu title='Contador' link="/contador" icon={<IconCode size={22}/>} />
                    <LinkMenu title='Calculadora' link="/calculadora" icon={<IconNumber size={22}/>} />
                </Menu>
                <Menu title="Comunicação">
                    <LinkMenu title='Direta' link='/comunicacao/direta' icon={<IconArrowDown size={22}/>}/>
                    <LinkMenu title='Indireta' link="/comunicacao/indireta" icon={<IconArrowUp size={22}/>} />
                </Menu>
            </AreaLateral>
            <div className="flex-1 flex flex-col">
                <Cabecalho>
                    {/* {renderTitle('Curso para Devs', 'O melhor curso de programação')} */}
                    {renderTitle(props.title, props.subtitle)}
                </Cabecalho>
                <Conteudo>
                    {props.children}
                </Conteudo>
                <Rodape marca="Uma comunidade para Devs" texto="Criado em 2026" />
            </div>
        </main>
    );
}