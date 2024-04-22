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
                        <li className="mr-10 hover:text-gray-500 hover:cursor-pointer"><SmoothScroll to="features" spy={true} smooth={true} offset={0} duration={500}>Features</SmoothScroll></li>
                        <li className="mr-10 hover:text-gray-500 hover:cursor-pointer"><SmoothScroll to="how-it-works" spy={true} smooth={true} offset={0} duration={500}>How it works</SmoothScroll></li>
                        <li className="mr-10 hover:text-gray-500"><Link href="/about-us">About Us</Link></li>
                        <li className="mr-20 hover:text-gray-500"><Link href="/contact-us">Contact Us</Link></li>
                        <li><button className="w-[126px] h-[42px] border rounded-full">Get in touch</button></li>
                    </ul>
                </div>
            </div>
        </nav >
    )
}

