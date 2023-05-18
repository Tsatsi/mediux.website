import Image from "next/image"

export default function Header() {
    return (
        <div className="w-11/12 sm:w-9/12 lg:flex items-center">
            <header>
                <h1 className="font-bold text-xl pt-5 sm:text-6xl">Why we exist</h1>
                <p className="mt-4 sm:w-6/12 text-grey">
                    We believe medical professionals and their patients deserve tools that
                    offer a better experience and are on a mission to build this tools.
                </p>
            </header>
            <Image src="/img/health-worker.png" width={800} height={500} alt="header-image" />
        </div >
    )
}