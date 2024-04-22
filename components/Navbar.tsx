import Image from "next/image"
import { Link as SmoothScroll } from "react-scroll"
import Link from "next/link"
import { useState } from "react"

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false)
    return (
        <nav className="flex justify-center">
            <div className="lg:w-[1240px] lg:h-[90px]">
                <div className="hidden lg:flex h-full justify-between items-center">
                    <Link href="/"><Image src="/img/mediux-logo.png" width={120} height={120} alt="logo" /></Link>
                    <ul className="flex items-center text-[14px]">
                        <li className="mr-10 hover:text-gray-500 hover:cursor-pointer"><SmoothScroll to="features" spy={true} smooth={true} offset={-70} duration={500}>Features</SmoothScroll></li>
                        <li className="mr-10 hover:text-gray-500 hover:cursor-pointer"><SmoothScroll to="how-it-works" spy={true} smooth={true} offset={0} duration={500}>How it works</SmoothScroll></li>
                        <li className="mr-10 hover:text-gray-500"><Link href="/about-us">About Us</Link></li>
                        <li className="mr-20 hover:text-gray-500"><Link href="/contact-us">Contact Us</Link></li>
                        <Link href="/" ><li className="hover:bg-[#437C9D] hover:text-white w-[128px] h-[44px] border-[#19314E] hover:border-none rounded-full border text-[14px] mr-[13px] flex items-center justify-center">Get in touch</li></Link>
                    </ul>
                </div>
            </div>
        </nav >
    )
}

