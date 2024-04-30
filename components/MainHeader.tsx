import Link from "next/link";
import Image from "next/image";

export default function dMainHeader() {

    return (
        <div className="flex justify-center mt-8 mb-16 md:mb-20 mb:mt-0">
            <header className="flex  w-11/12 lg:w-[1240px] md:h-[508px] md:items-center justify-between">
                <div className="w-11/12 md:w-7/12 ">
                    <h1 className="text-[28px] md:text-[40px] text-[#19314E] font-semibold">Medical practice management software that drives <span className="text-[#437C9D]">efficient</span></h1>
                    <h1 className="text-[28px] md:text-[40px] text-[#437C9D] font-semibold"> and profitable practices</h1>
                    <h1 className="text-[#8597AC] my-[39px]">Manage your practice efficiently with software designed to improve the experience of medical professionals</h1>
                    <div>
                        <h1 className="bg-[#437C9D] text-white hover:bg-[#437C9D] hover:text-white w-[128px] h-[44px] hover:border-none rounded-full border text-[14px] mr-[13px] flex items-center justify-center"> <Link href="/contact-us" >Get started</Link></h1>
                    </div>
                </div>
                <Image src="/img/main-header-image.png" className="w-[400px] h-[400px] hidden md:block" width={500} height={500} alt="doctor" />
            </header>
        </div>
    )
}
