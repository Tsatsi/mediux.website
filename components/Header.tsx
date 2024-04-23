import Image from "next/image"
import Link from "next/link"

export default function Header() {
    return (
        <header className="flex justify-center">
            <div className="w-11/12 lg:w-[1240px] flex justify-between">
                <div className="lg:w-[631px] mt-[50px]">
                    <h1 className="text-[40px] font-semibold text-[#19314E]">Why we exist</h1>
                    <p className="text-[#8597AC] my-[30px]">
                        We believe medical professionals and their patients deserve tools that
                        offer a better experience and are on a mission to build this tools.
                    </p>
                    <Link href="/contact-us" ><h1 className="hover:bg-[#437C9D] hover:text-white w-[128px] h-[44px] border-[#19314E] hover:border-none rounded-full border text-[14px] mr-[13px] flex items-center justify-center">Get in touch</h1></Link>
                </div>
                <Image src="/img/health-worker.png" className="hidden lg:block" width={400} height={500} alt="header-image" />
            </div>
        </header >
    )
}