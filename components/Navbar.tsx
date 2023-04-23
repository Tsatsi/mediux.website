import Image from "next/image"
import Link from "next/link"
import Container from "./Container"

export default function Navbar () {
    return (
            <nav  className="border-b" style={{height:"70px"}}>
                <div className="sm:hidden flex flex-col justify-center h-full">
                    <div className="flex justify-center">
                        <div className="flex justify-between w-11/12">
                            <div>
                                <Image src="/img/mediux-logo.svg" width={120} height={120} alt="logo"/>
                            </div>
                            <div>
                                <Image src="/img/menu.svg" width={30} height={30} alt="burger-menu"/>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="hidden sm:flex justify-center h-full items-center">
                <div className="w-9/12">
                    <div className="flex justify-between items-center">
                        <div>
                            <Link href="/"><Image src="/img/mediux-logo.svg" width={120} height={120} alt="logo"/></Link>
                        </div>
                        <ul className="flex items-center">
                            <li className="mr-10 hover:text-gray-500"><Link href="/#features">Features</Link></li>
                            <li className="mr-10 hover:text-gray-500"><Link href="/#how-it-works">How it works</Link></li>
                            <li className="mr-10 hover:text-gray-500"><Link href="#">Insights</Link></li>
                            <li className="mr-10 hover:text-gray-500"><Link href="about-us">About Us</Link></li>
                            <li className="mr-20 hover:text-gray-500"><Link href="/contact">Contact Us</Link></li>
                            <li className="border rounded"><button style={{width:"164px", height:"50px"}}>Sign in</button></li>
                        </ul>
                    </div>
                </div>
                </div>
             </nav>
    )
}