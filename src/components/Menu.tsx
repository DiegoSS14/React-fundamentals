interface MenuProps {
    title: string
    children: any
}

export default function Menu(props: MenuProps) {
    return (
        <nav className="flex flex-col px-4">
            <h2 className="text-gray-500">{props.title}</h2>
            <article className="flex flex-col">
                {props.children}
            </article>
        </nav>
    )
}