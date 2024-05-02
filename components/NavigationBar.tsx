import Image from "next/image"
import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import BurgarMenu from "./icons/BurgarMenu"
import MediuxDarkLogo from "./icons/MediuxDarkLogo"
import { X } from "lucide-react"

export default function NavigationBar() {
    const menuRef = useRef<HTMLInputElement>(null);
    const [isOpen, setIsOpen] = useState(false)
    useEffect(() => {
        function handleClickOutside(event: any) {
            if (!menuRef.current?.contains(event.target)) {
                setIsOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    return (
        <nav className="sticky top-0 z-20 bg-white">
            <div className="lg:hidden flex flex-col justify-center h-full">
                <div className="flex justify-center items-center h-[80px]">
                    <div className="flex justify-between w-11/12">
                        <div>
                            <Link href="/"><MediuxDarkLogo /></Link>                        </div>
                        <div className="flex">
                            <Link href="/contact-us" ><li className="hover:bg-[#437C9D] hover:text-white w-[128px] h-[44px] border-[#19314E] hover:border-none rounded-full border text-[14px] mr-[13px] flex items-center justify-center">Get started</li></Link>
                            <div onClick={() => { setIsOpen(!isOpen) }}>
                                {!isOpen ? <BurgarMenu /> : <div className="w-[44px] h-[44px] rounded-full border flex justify-center items-center"><X /></div>}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {isOpen && <div className="absolute right-0 top-8 mt-12 lg:hidden flex justify-end w-11/12">
                <div ref={menuRef} className="w-full px-[24px] mr-4 bg-[#F9FAFB] rounded absolute">
                    <ul className="">
                        <li className="mt-[28px] mb-[24px]"><Link href="/#features-2">Features</Link></li>
                        <li className=""><Link href="/#how-it-works">How it works</Link></li>
                        <li className="my-[24px]"><Link href="/about-us">About Us</Link></li>
                        <li className="mb-[24px]"><Link href="/contact-us">Contact us</Link></li>
                    </ul>
                </div>
            </div>}
            <div className="hidden lg:flex justify-center lg:h-[90px] items-center">
                <div className="lg:w-[1240px]">
                    <div className="flex justify-between items-center">
                        <div>
                            <Link href="/"><Image src="/img/logo-1.png" width={120} height={120} alt="logo" /></Link>
                        </div>
                        <ul className="flex items-center text-[14px]">
                            <li className="mr-10 hover:text-gray-500"><Link href="/#features">Features</Link></li>
                            <li className="mr-10 hover:text-gray-500"><Link href="/#how-it-works">How it works</Link></li>
                            <li className="mr-10 hover:text-gray-500"><Link href="/about-us">About Us</Link></li>
                            <li className="mr-10 hover:text-gray-500"><Link href="/contact-us">Contact Us</Link></li>
                            <Link href="/contact-us" ><li className="hover:bg-[#437C9D] hover:text-white w-[128px] h-[44px] border-[#19314E] hover:border-none rounded-full border text-[14px] mr-[13px] flex items-center justify-center">Get started</li></Link>
                        </ul>
                    </div>
                </div>
            </div>
        </nav >
    )
}