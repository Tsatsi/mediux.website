import Image from "next/image"
import { Link as SmoothScroll } from "react-scroll"
import Link from "next/link"
import { useState } from "react"

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false)
    return (
        <nav className="border-b" style={{ height: "70px" }}>
            <div className="lg:hidden flex flex-col justify-center h-full">
                <div className="flex justify-center">
                    <div className="flex justify-between w-11/12">
                        <div>
                            <Link href="/"><Image src="/img/mediux-logo.png" width={120} height={120} alt="logo" /></Link>
                        </div>
                        <div onClick={() => { setIsOpen(!isOpen) }}>
                            <Image src="/img/menu.svg" width={30} height={30} alt="burger-menu" />
                        </div>
                    </div>
                </div>
            </div>
            {isOpen && <div className="absolute right-0 top-0 mt-12 lg:hidden flex justify-end w-11/12">
                <div className="bg-green-500 w-full h-96 mr-4 rounded absolute" style={{ backgroundColor: "#0B0A33" }}>
                    <ul className="font-bold text-white">
                        <li className="pl-2 mt-2 hover:text-gray-500"><SmoothScroll to="features" spy={true} smooth={true} offset={-50} duration={500}>Features</SmoothScroll></li>
                        <li className="pl-2 mt-2 hover:text-gray-500"><SmoothScroll to="how-it-works" spy={true} smooth={true} offset={-50} duration={500}>How it works</SmoothScroll></li>
                        <li className="pl-2 mt-2 hover:text-gray-500"><Link href="/blog">Insights</Link></li>
                        <li className="pl-2 mt-2 hover:text-gray-500"><Link href="/about-us">About Us</Link></li>
                        <li className="pl-2 mt-2 hover:text-gray-500"><Link href="/contact-us">Contact us</Link></li>
                        <li className="pl-2 mt-2 mb-2 hover:text-gray-500"><Link href="about-us">Sign in</Link></li>
                    </ul>
                </div>
            </div>}
            <div className="hidden lg:flex justify-center h-full items-center">
                <div className="w-9/12">
                    <div className="flex justify-between items-center">
                        <div>
                            <Link href="/"><Image src="/img/mediux-logo.png" width={120} height={120} alt="logo" /></Link>
                        </div>
                        <ul className="flex items-center">
                            <li className="mr-10 hover:text-gray-500 hover:cursor-pointer"><SmoothScroll to="features" spy={true} smooth={true} offset={0} duration={500}>Features</SmoothScroll></li>
                            <li className="mr-10 hover:text-gray-500 hover:cursor-pointer"><SmoothScroll to="how-it-works" spy={true} smooth={true} offset={0} duration={500}>How it works</SmoothScroll></li>
                            <li className="mr-10 hover:text-gray-500"><Link href="/blog">Insights</Link></li>
                            <li className="mr-10 hover:text-gray-500"><Link href="/about-us">About Us</Link></li>
                            <li className="mr-20 hover:text-gray-500"><Link href="/contact-us">Contact Us</Link></li>
                            <li className="border rounded hover:bg-primary-blue transition delay-150 hover:text-white"><button className="" style={{ width: "164px", height: "50px" }}>Sign in</button></li>
                        </ul>
                    </div>
                </div>
            </div>
        </nav >
    )
}