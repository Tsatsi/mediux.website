import Image from "next/image"
import { Link as SmoothScroll } from "react-scroll"
import Link from "next/link"
import { useState } from "react"
import BurgarMenu from "./icons/BurgarMenu"

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false)
    return (
        <nav className="">
            <div className="lg:hidden flex flex-col justify-center h-full">
                <div className="flex justify-center items-center h-[80px]">
                    <div className="flex justify-between w-11/12">
                        <div>
                            <Link href="/"><Image src="/img/mediux-logo.png" className="h-[40px]" width={120} height={120} alt="logo" /></Link>
                        </div>

                        <div className="flex">
                            <Link href="/contact-us" ><li className="hover:bg-[#437C9D] hover:text-white w-[128px] h-[44px] border-[#19314E] hover:border-none rounded-full border text-[14px] mr-[13px] flex items-center justify-center">Get started</li></Link>
                            <div onClick={() => { setIsOpen(!isOpen) }}>
                                <BurgarMenu />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {isOpen && <div className="absolute right-0 top-0 mt-12 lg:hidden flex justify-end w-11/12">
                <div className="bg-green-500 w-full h-96 mr-4 rounded absolute" style={{ backgroundColor: "#0B0A33" }}>
                    <ul className="font-bold text-white">
                        <li className="pl-2 mt-2 hover:text-gray-500"><Link href="/#features">Features</Link></li>
                        <li className="pl-2 mt-2 hover:text-gray-500"><Link href="/#how-it-works">How it works</Link></li>
                        <li className="pl-2 mt-2 hover:text-gray-500"><Link href="/blog">Insights</Link></li>
                        <li className="pl-2 mt-2 hover:text-gray-500"><Link href="/about-us">About Us</Link></li>
                        <li className="pl-2 mt-2 hover:text-gray-500"><Link href="/contact-us">Contact us</Link></li>
                        <li className="pl-2 mt-2 mb-2 hover:text-gray-500"><Link href="about-us">Sign in</Link></li>
                    </ul>
                </div>
            </div>}
            <div className="hidden lg:flex justify-center lg:h-[90px] items-center">
                <div className="lg:w-[1240px]">
                    <div className="flex justify-between items-center">
                        <div>
                            <Link href="/"><Image src="/img/mediux-logo.png" width={120} height={120} alt="logo" /></Link>
                        </div>
                        <ul className="flex items-center text-[14px]">
                            <li className="mr-10 hover:text-gray-500 hover:cursor-pointer"><SmoothScroll to="features" spy={true} smooth={true} offset={-70} duration={500}>Features</SmoothScroll></li>
                            <li className="mr-10 hover:text-gray-500 hover:cursor-pointer"><SmoothScroll to="how-it-works" spy={true} smooth={true} offset={0} duration={500}>How it works</SmoothScroll></li>
                            <li className="mr-10 hover:text-gray-500"><Link href="/about-us">About Us</Link></li>
                            <Link href="/contact-us" ><li className="hover:bg-[#437C9D] hover:text-white w-[128px] h-[44px] border-[#19314E] hover:border-none rounded-full border text-[14px] mr-[13px] flex items-center justify-center">Get started</li></Link>
                        </ul>
                    </div>
                </div>
            </div>
        </nav >
    )
}

