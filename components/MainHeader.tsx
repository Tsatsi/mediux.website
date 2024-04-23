import Link from "next/link";
import RequestButton from "./RequestButton";
import Image from "next/image";

export default function dMainHeader() {

    return (
        <div className="flex justify-center">
            <header className="flex  w-11/12 lg:w-[1240px] h-[508px] items-center">
                <div className="w-7/12">
                    <h1 className="text-[40px] text-[#19314E] font-semibold">Medical practice management software that drives <span className="text-[#437C9D]">efficient</span></h1>
                    <h1 className="text-[40px] text-[#437C9D] font-semibold"> and profitable practices</h1>
                    <h1 className="text-[#8597AC] my-[39px]">Manage your practice efficiently with software designed to improve the experience of medical professionals</h1>
                    <div>
                        <Link href="/contact-us" ><h1 className="hover:bg-[#437C9D] hover:text-white w-[128px] h-[44px] border-[#19314E] hover:border-none rounded-full border text-[14px] mr-[13px] flex items-center justify-center">Get in touch</h1></Link>
                    </div>
                </div>
                <Image src="/img/doctors.png" className="w-[400px] h-[400px]" width={500} height={500} alt="doctor" />
            </header>
        </div>
    )
}
