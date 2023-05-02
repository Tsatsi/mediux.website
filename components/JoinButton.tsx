import Link from "next/link"

export default function JoinButton() {
    return (
        <Link href="/">
            <div className="w-38 h-12 flex items-center justify-between text-white rounded px-2" style={{ backgroundColor: "#0B1B50" }}>
                <h1>Join early access</h1>
            </div>
        </Link>
    )
}