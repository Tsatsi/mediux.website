import Link from "next/link"
import Image from "next/image"
import { Link as SmoothScroll } from "react-scroll"
import MediuxLightLogo from "./icons/MediuxLightLogo"
export default function Footer2() {
    return (
        <footer className="flex flex-col justify-center items-center md:h-[300px] lg:h-[398px] py-[40px] md:py-0" style={{ background: "linear-gradient(225deg, #4E7C96 0%, #19314E 100%)" }}>
            <div className="lg:w-[1240px] w-11/12 lg:h-[230px] md:flex justify-between">
                <div className="lg:w-full">
                    <Link href="/">
                        <MediuxLightLogo />
                    </Link>
                    <p className="md:w-[256px] text-[#F9FAFB] mt-[40px] text-[18px]">Practice management software that drives your clinic or practice forward.</p>
                </div>
                <div className="grid grid-cols-2 text-[14px] mt-[30px] md:mt-0">
                    <div className="text-[#F9FAFB] md:text-end">
                        <h1 className="font-medium mb-[20px]">Useful links</h1>
                        <ul className="opacity-[0.8]">
                            <li className="cursor-pointer"><SmoothScroll to="features" spy={true} smooth={true} offset={450} duration={500}>Features</SmoothScroll></li>
                            <li className="my-[20px] cursor-pointer" ><SmoothScroll to="how-it-works" spy={true} smooth={true} offset={-60} duration={500}>How it works</SmoothScroll></li>
                            <li><Link href="/about-us">About us</Link></li>
                            <li className="my-[20px]"><Link href="/contact-us">Contact us</Link></li>
                            <li className="md:hidden"><Link href="/privacy-policy">Privacy Policy</Link></li>
                            <li className="mt-[20px] md:hidden"><Link href="/terms-and-conditions">Terms and Conditions</Link></li>
                        </ul>
                    </div>
                    <div className="text-[#F9FAFB] md:text-end">
                        <h1 className="font-medium">Contact us</h1>
                        <ul className="opacity-[0.8]">
                            <li className="my-[20px]">+27 10 492 6989</li>
                            <li>hello@wisemind.co.za</li>
                            <li className="mt-[20px]">Pendoring Office Park 299, Blackheath 2195</li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className="md:flex justify-center hidden w-full text-[14px]">
                <div className="md:w-11/12 lg:w-[1240px] flex justify-between">
                    <h1 className="text-[#D7DEE5] opacity-[0.8] mt-[30px] md:mt-0">© 2024 MediUX PTY Ltd. All rights reserved.</h1>
                    <div className="text-[#D7DEE5] opacity-[0.8]">
                        <Link className="mr-10" href="/privacy-policy">Privacy Policy</Link>
                        <Link href="/terms-and-conditions">Terms and Conditions</Link>
                    </div>
                </div>
            </div>
            <h1 className="text-[#D7DEE5] opacity-[0.8] mt-[30px] md:hidden">© 2024 MediUX PTY Ltd. All rights reserved.</h1>
        </footer >
    )
}