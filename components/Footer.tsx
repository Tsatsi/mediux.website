import Image from "next/image"
import Link from "next/link"
import FooterContainer from "./FooterContainer"

export default function Footer () {
    return(
        <FooterContainer>
            <footer className="mt-14 ml-10 sm:ml-0 sm:flex sm:justify-between">
                <div className="sm:w-3/12">
                    <div className="sm:hidden">
                        <Image src="/img/mediux-logo.svg" width={250} height={250} alt="logl"/>
                    </div>
                    <div className="hidden sm:block">
                        <Image src="/img/mediux-logo.svg" width={180} height={180} alt="logl"/>
                    </div>
                    <p className="mt-4 w-3/12 sm:w-full">
                        Lorem Ipsum is simply dummy
                        text of the printing and ndustry.
                        Lorem Ipsum has been the
                    </p>
                    <div className="mt-4 flex justify-between w-32">
                        <div>
                            <Image src="/img/facebook-logo.svg" width={25} height={25} alt="logl"/>
                        </div>
                        <div>
                            <Image src="/img/twitter-logo.svg" width={25} height={25} alt="logl"/>
                        </div>
                        <div>
                            <Image src="/img/youtube-logo.svg" width={25} height={25} alt="logl"/>
                        </div>
                    </div>
                </div>
                <div className="mt-10 sm:mt-0">
                    <h1 className="text-4xl sm:text-2xl font-bold">Useful Links</h1>
                    <ul className="">
                        <li className="mt-4"><Link href="#">Features</Link></li>    
                        <li className="mt-1"><Link href="#">How it works</Link></li>
                        <li className="mt-1"><Link href="/#">Insights</Link></li>
                        <li className="mt-1"><Link href="/#">About Us</Link></li>
                        <li className="mt-1"><Link href="#">Contact Us</Link></li>
                    </ul>
                </div>
                <div className="mt-10 sm:mt-0">
                    <h1 className="text-4xl sm:text-2xl font-bold">Help</h1>
                    <ul className="">
                        <li className="mt-4"><Link href="#">Support</Link></li>    
                        <li className="mt-1"><Link href="#">Live Chat</Link></li>
                        <li className="mt-1"><Link href="/#">Info@gmail.com</Link></li>
                    </ul>
                </div>
                <div className="mt-10 sm:mt-0">
                    <h1 className="text-4xl sm:text-2xl font-bold">Social Media</h1>
                    <ul className="">
                        <li className="mt-4"><Link href="#">Facebook</Link></li>    
                        <li className="mt-1"><Link href="#">Instagram</Link></li>
                        <li className="mt-1"><Link href="/#">Linkdin</Link></li>

                    </ul>
                </div>
            </footer>
        </FooterContainer>
        
    )
}