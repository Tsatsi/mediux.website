import Link from "next/link"
import Image from "next/image"
export default function Footer() {
    return (
        <footer>
            <div className="flex justify-center">
                <div className="w-11/12 sm:w-9/12 sm:grid sm:grid-cols-4 my-10 sm:my-20">
                    <div>
                        <div className="w-4/12 lg:w-4/12">
                            <Link href="/"><Image src="/img/mediux-logo.png" width={120} height={120} alt="logo" /></Link>
                        </div>
                        <p className="w-9/12 text-grey mt-1">
                            Lorem Ipsum is simply dummy
                            text of the printing and ndustry.
                            Lorem Ipsum has been the
                        </p>
                        <div className="flex mt-5">
                            <div><Image src="/img/facebook-logo.svg" width={25} height={25} alt="" /></div>
                            <div className="ml-2"><Image src="/img/twitter-logo.svg" width={25} height={25} alt="" /></div>
                            <div className="ml-2"><Image src="/img/youtube-logo.svg" width={25} height={25} alt="" /></div>
                        </div>
                    </div>
                    <div className="mt-4 sm:mt-0">
                        <h1 className="text-2xl font-bold text-primary-blue">Useful Links</h1>
                        <ul>
                            <li className="mt-1"><Link href="/#features">Features</Link></li>
                            <li className="mt-1"><Link href="/#How-it-works">How it works</Link></li>
                            <li className="mt-1"><Link href="/blog">Insights</Link></li>
                            <li className="mt-1"><Link href="/about-us">About Us</Link></li>
                            <li className="mt-1"><Link href="/contact-us">Contact Us</Link></li>
                        </ul>
                    </div>
                    <div className="mt-4 sm:mt-0">
                        <h1 className="text-2xl font-bold text-primary-blue">Help</h1>
                        <ul className="">
                            <li className="mt-1"><Link href="">Support</Link></li>
                            <li className="mt-1"><Link href="">Live Chat</Link></li>
                            <li className="mt-1"><Link href="">info@gmail.com</Link></li>
                        </ul>

                    </div>
                    <div className="mt-4 sm:mt-0">
                        <h1 className="text-2xl font-bold text-primary-blue">Social Media</h1>
                        <ul className="">
                            <li className="mt-1"><Link href="">Facebook</Link></li>
                            <li className="mt-1"><Link href="">Instagram</Link></li>
                            <li className="mt-1"><Link href="">Linkdin</Link></li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className="text-white flex justify-center h-fit" style={{ backgroundColor: "#0B1B50", height: "110px" }}>
                <div className="flex flex-col sm:flex-row-reverse items-center w-9/12 justify-center">
                    <div className="w-full flex justify-between sm:justify-end">
                        <h1 className="sm:mx-12"><Link href="privacy-policy">Privacy Policy</Link></h1>
                        <h1><Link href="/terms-and-conditions">Terms & Conditions</Link></h1>
                    </div>
                    <h1 className="pt-2 sm:w-full">Copyright &copy; 2023</h1>
                </div>
            </div>
        </footer >
    )
}