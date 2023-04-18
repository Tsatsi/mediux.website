import Link from "next/link"
import Image from "next/image"
export default function Footer(){
    return(
        <footer className="w-full">
            <div className="">
                <div className="ml-5">
                    <h1 className="mb-2">
                        <Image src="/img/mediux-logo.svg" width={120} height={120} alt="logo"/>
                    </h1>
                    <p className="w-7/12">
                        Lorem Ipsum is simply dummy
                        text of the printing and ndustry.
                        Lorem Ipsum has been the
                    </p>
                    <div className="flex mt-2">
                        <div><Image src="/img/facebook-logo.svg" width={20} height={20} alt=""/></div>
                        <div className="ml-2"><Image src="/img/twitter-logo.svg" width={20} height={20} alt=""/></div>
                        <div className="ml-2"><Image src="/img/youtube-logo.svg" width={20} height={20} alt=""/></div>
                    </div>
                </div>
                <div className="ml-5">
                    <h1 className="text-2xl mt-5 mb-2 font-bold">Useful Links</h1>
                    <ul>
                        <li className="mt-1"><Link href="">Features</Link></li>
                        <li className="mt-1"><Link href="">How it works</Link></li>
                        <li className="mt-1"><Link href="">Insights</Link></li>
                        <li className="mt-1"><Link href="">About Us</Link></li>
                        <li className="mt-1"><Link href="">Contact Us</Link></li>
                    </ul>
                </div>
                <div className="ml-5">
                    <h1 className="text-2xl mt-5 mb-2 font-bold">Help</h1>
                    <ul>
                        <li className="mt-1"><Link href="">Support</Link></li>
                        <li className="mt-1"><Link href="">Live Chat</Link></li>
                        <li className="mt-1"><Link href="">info@gmail.com</Link></li>
                    </ul>
                    
                </div>
                <div className="ml-5">
                    <h1 className="text-xl mt-5 mb-2 font-bold">Social Media</h1>
                    <ul>
                        <li className="mt-1"><Link href="">Facebook</Link></li>
                        <li className="mt-1"><Link href="">Instagram</Link></li>
                        <li className="mt-1"><Link href="">Linkdin</Link></li>
                    </ul>
                </div>
            </div>
        </footer>
    )
}