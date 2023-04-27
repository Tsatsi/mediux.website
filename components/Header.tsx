import Image from "next/image"
import Button from "./Button"
export default function Header() {
    return (
        <div className="w-11/12 sm:w-9/12 sm:grid sm:grid-cols-2 items-center">
            <header>
                <h1 className="font-bold text-xl pt-5 sm:text-6xl">Why we exist</h1>
                <p className="mt-4 sm:w-8/12">
                    We believe medical professionals and their patients deserve tools that
                    offer a better experience and are on a mission to build this tools.
                </p>
            </header>
        </div>
    )
}