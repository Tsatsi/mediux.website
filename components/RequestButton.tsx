import Link from "next/link"
import ArrowIcon from "components/icons/ArrowIcon"

export default function RequestButton() {
    return (
        <Link href="/">
            <div className="w-44 h-12 flex items-center justify-between text-white rounded px-2" style={{ backgroundColor: "#0B1B50" }}>
                <h1>Request a demo</h1>
                <ArrowIcon />
            </div>
        </Link>
    )
}