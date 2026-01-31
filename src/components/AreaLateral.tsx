interface AreaLateralProps{
    children: any
}

export default function AreaLateral(props: AreaLateralProps) {
    return (
        <div className={`
            bg-red-black 
            flex flex-col 
            w-[30%] max-w-62 h-full min-h-screen
            gap-6
            bg-gray-950
        `}>
            {props.children}
        </div>
    )
}