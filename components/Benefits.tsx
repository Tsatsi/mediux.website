import Image from "next/image"
import benefits from "data/benefits.json"
import BenefitsCard from "./BenefitsCard";
import Link from "next/link";




export default function Benefits() {
    return (
        <div className="flex justify-center items-center h-[900px]">
            <div className="w-[1240px] flex justify-center">
                <div className="flex justify-between w-11/12">
                    <div>
                        <Image src="/img/iphone.png" width={350} height={300} alt="phone" />
                    </div>
                    <div>
                        <h1 className="text-[28px] font-semibold">You can benefit from <span className="text-[#437C9D]">implementing Mediux</span></h1>
                        <h1 className=" text-[28px] mb-[33px] font-semibold">in your medical practice in many ways</h1>
                        {
                            benefits.map((benefit, index) => (
                                <BenefitsCard key={index} itemNumber={benefit.itemNumber} title={benefit.title} description={benefit.description} />
                            ))
                        }
                    </div>
                </div>
            </div>
        </div>
    )
}