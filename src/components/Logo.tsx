import Link from "next/link";

export default function Logo() {
    return (
        <div className={`
            w-full h-24 flex items-center justify-center 
            bg-amber-500
            `}>
            <Link href='/' className="font-bold text-4xl text-white">
                I'DEV
            </Link>
        </div>
    )
}