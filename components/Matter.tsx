import Link from "next/link";
import Card from "./Card"
import data from 'data/matter.json'

interface Data {
    title: string;
    text: string;
    icon: string;
}

export default function Matter() {
    return (
        <div className="flex justify-center mt-14 md:my-[80px]">
            <div className="lg:w-[1240px] md:h-[800px] lg:h-[604px] flex flex-col justify-center bg-[#EBEEF2] items-center rounded-xl py-[40px] md:py-0">
                <h1 className="text-[28px] text-center mb-[20px] md:mb-[90px] font-semibold">Why Medical <span className="text-[#437C9D]">User Experience</span> Matters to us</h1>
                <div className="w-11/12 lg:w-full md:px-4 lg:px-0 md:grid md:grid-cols-2 md:gap-[24px] lg:flex lg:gap-x-[24px] justify-center">
                    {data.map((data: Data) => {
                        return (
                            <Card key={data.title} title={data.title} text={data.text} icon={data.icon} />
                        )
                    })}
                    <div className="w-full flex justify-center mt-10 md:hidden">
                        <Link href="/contact-us" ><h1 className="hover:bg-[#437C9D] hover:text-white w-[128px] h-[44px] bg-[#437C9D] text-white hover:border-none rounded-full border text-[14px] mr-[13px] flex items-center justify-center">Get started</h1></Link>
                    </div>
                </div>

            </div>
        </div>
    )
}