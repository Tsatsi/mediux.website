import Image from "next/image"
import Link from "next/link"
import Container from "./Container"

export default function Navbar () {
    return (
        <Container>
            <nav className="h-full flex justify-between items-center">
                <div className="sm:hidden ml-10">
                    <Image src="/img/mediux-logo.svg" width={250} height={250} alt="logo"/>
                </div>
                <div className="sm:hidden mr-10">
                <   Image src="/img/menu.svg" width={100} height={100} alt="menu"/>
                </div>
                <div className="hidden sm:block">
                    <Image src="/img/mediux-logo.svg" width={180} height={180} alt="logo"/>
                </div>
                <ul className="hidden sm:flex items-center">
                    <li className="mr-10 hover:text-gray-500"><Link href="#">Features</Link></li>    
                    <li className="mr-10 hover:text-gray-500"><Link href="#">How it works</Link></li>
                    <li className="mr-10 hover:text-gray-500"><Link href="/#">Insights</Link></li>
                    <li className="mr-10 hover:text-gray-500"><Link href="/about-us">About Us</Link></li>
                    <li className="mr-20 hover:text-gray-500"><Link href="#">Contact Us</Link></li>
                    <li className="">
                        <button className="border w-36 rounded h-10">
                            Sign In
                        </button>
                    </li>
                </ul>
                
             </nav>
        </Container>
    )
}