import Link from "next/link"

export default function JoinButton() {
    return (
        <Link href="/">
            <div className="w-38 lg:w-[200px] h-12 flex items-center  justify-center transition text-white rounded px-2 bg-primary-blue hover:bg-light-blue">
                <h1>Request demo</h1>
            </div>
        </Link>
    )
}