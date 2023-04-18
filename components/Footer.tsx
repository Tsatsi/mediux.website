import Link from "next/link"
import Image from "next/image"
export default function Footer(){
    return(
        <footer>
            <div className="sm:flex justify-center" >
                <div className="sm:flex sm:justify-between sm:w-9/12 items-center sm:h-96">
                    <div className="sm:w-1/4">
                        <div className="pt-16 mb-2 ml-5 sm:ml-0">
                            <Image src="/img/mediux-logo.svg" width={120} height={120} alt="logo"/>
                        </div>
                        <p className="w-7/12 ml-5 sm:ml-0">
                            Lorem Ipsum is simply dummy
                            text of the printing and ndustry.
                            Lorem Ipsum has been the
                        </p>
                        <div className="flex mt-2 sm:mt-4 ml-5 sm:ml-0 sm:mb-5">
                            <div><Image src="/img/facebook-logo.svg" width={25} height={25} alt=""/></div>
                            <div className="ml-2"><Image src="/img/twitter-logo.svg" width={25} height={25} alt=""/></div>
                            <div className="ml-2"><Image src="/img/youtube-logo.svg" width={25} height={25} alt=""/></div>
                        </div>
                    </div>
                    <div>
                        <h1 className="text-2xl mt-10 mb-2 font-bold ml-5 sm:ml-0">Useful Links</h1>
                        <ul className="ml-5 sm:ml-0">
                            <li className="mt-1"><Link href="#">Features</Link></li>
                            <li className="mt-1"><Link href="#">How it works</Link></li>
                            <li className="mt-1"><Link href="#">Insights</Link></li>
                            <li className="mt-1"><Link href="#">About Us</Link></li>
                            <li className="mt-1"><Link href="#">Contact Us</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h1 className="text-2xl mt-10 sm:mt-0 mb-2 font-bold ml-5 sm:ml-0">Help</h1>
                        <ul className="ml-5 sm:ml-0">
                            <li className="mt-1"><Link href="">Support</Link></li>
                            <li className="mt-1"><Link href="">Live Chat</Link></li>
                            <li className="mt-1"><Link href="">info@gmail.com</Link></li>
                        </ul>
                        
                    </div>
                    <div>
                        <h1 className="text-xl mt-10 mb-2 sm:mt-0 font-bold ml-5 sm:ml-0">Social Media</h1>
                        <ul className="ml-5 sm:ml-0">
                            <li className="mt-1"><Link href="">Facebook</Link></li>
                            <li className="mt-1"><Link href="">Instagram</Link></li>
                            <li className="mt-1"><Link href="">Linkdin</Link></li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className="text-white flex justify-center h-fit" style={{backgroundColor:"#0B1B50", height:"121px"}}>
                <div className="flex flex-col sm:flex-row-reverse items-center w-9/12 justify-center">
                    <div className="w-full flex justify-between sm:justify-normal sm:justify-end">
                        <h1 className="sm:mx-12">Privacy Policy</h1>
                        <h1>Terms & Conditions</h1>
                    </div>
                    <h1 className="pt-2 sm:w-full">Copyright &copy; 2023</h1>
                </div>
            </div>
        </footer>
    )
}