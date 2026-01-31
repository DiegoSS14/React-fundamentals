import Link from "next/link";

interface LinkMenuProps{
    title: string
    link?: string
    icon?: any
}

export default function LinkMenu(props: LinkMenuProps) {
    return (
        <Link
            href={props.link ?? '/'}
            className={`
                w-full h-fit 
                flex items-center 
                px-3 py-3 gap-2
                hover:bg-gray-900
                rounded-md
                transition-colors
                duration-500
        `}>
            {props.icon}
            {props.title ?? 'buttom'}
        </Link>
    )
}