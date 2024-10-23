import Link from "next/link";
import Card from "./Card"
import data from 'data/matter.json'
import GetStartedButton from "./GetStartedButton";

interface Data {
    title: string;
    text: string;
    icon: string;
}

export default function Matter() {
    return (
        <div className="flex justify-center mt-14 my-[80px]">
            <div className="lg:w-[1240px]  lg:h-[604px] flex flex-col justify-center bg-[#EBEEF2] items-center rounded-xl py-[40px]">
                <h1 className="text-[28px] text-center mb-[20px] md:mb-[90px] font-semibold">Why Medical <span className="text-[#437C9D]">User Experience</span> Matters to us</h1>
                <div className="w-11/12 lg:w-full md:px-4 lg:px-0 md:grid md:grid-cols-2 md:gap-[24px] lg:flex lg:gap-x-[24px] justify-center">
                    {data.map((data: Data) => {
                        return (
                            <Card key={data.title} title={data.title} text={data.text} icon={data.icon} />
                        )
                    })}
                </div>

                <div className="w-full flex justify-center mt-14">
                    <GetStartedButton className="bg-[#437C9D] text-white hover:bg-[#437C9D] hover:text-white" />
                </div>
            </div>
        </div>
    )
}