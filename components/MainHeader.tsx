import Link from "next/link";
import Image from "next/image";
import GetStartedButton from "./GetStartedButton";

export default function dMainHeader() {

    return (
        <div className="flex justify-center mt-8 mb-16 md:mb-20 mb:mt-0">
            <header className="flex  w-11/12 xl:w-[1240px] md:h-[508px] md:items-center justify-between">
                <div className="w-11/12 md:w-7/12 ">
                    <h1 className="text-[28px] md:text-[40px] text-[#19314E] font-semibold lg:w-full">Transform your medical practice with data-driven insights that improve patient <span className="text-[#437C9D]">outcomes</span> <span className="text-[#19314E]">and practice</span><span className="text-[28px] md:text-[40px] text-[#437C9D] font-semibold"> efficiency.</span> </h1>

                    <h1 className="text-[#8597AC] my-[39px] lg:w-9/12">Data-Driven Healthcare, Simplified</h1>
                    <div>
                        <GetStartedButton className="bg-[#437C9D] text-white hover:bg-[#437C9D] hover:text-white" />
                    </div>
                </div>
                <Image src="/img/main-header-image.png" className="w-[400px] h-[400px] hidden md:block" width={500} height={500} alt="doctor" />
            </header>
        </div>
    )
}
