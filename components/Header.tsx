import Image from "next/image"
import Link from "next/link"
import GetStartedButton from "./GetStartedButton"

export default function Header() {
    return (
        <header className="flex justify-center">
            <div className="w-11/12 lg:w-[1240px] flex justify-between">
                <div className="lg:w-[631px] mt-[50px]">
                    <h1 className="text-[40px] font-semibold text-[#19314E]">Why we exist</h1>
                    <p className="text-[#8597AC] my-[30px]">
                        We believe medical professionals and their patients deserve tools that
                        offer a better experience and we are on a mission to build these tools.
                    </p>
                    <GetStartedButton className="bg-[#437C9D] text-white hover:bg-[#437C9D] hover:text-white" />
                </div>
                <Image src="/img/doctor-1.png" className="hidden lg:block" width={400} height={500} alt="header-image" />
            </div>
        </header >
    )
}