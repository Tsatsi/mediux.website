import Link from "next/link"
import ArrowIcon from "components/icons/ArrowIcon"

export default function RequestButton() {
    return (
        <Link href="/">
            <div className="w-44 h-12 flex items-center justify-between transition bg-primary-blue hover:bg-light-blue lg:w-[240px] lg:justify-center text-white rounded px-2">
                <h1 className="lg:mr-4">Request a demo</h1>
                <ArrowIcon />
            </div>
        </Link>
    )
}