import Image from "next/image"
import benefits from "data/benefits.json"
import BenefitsCard from "./BenefitsCard";
import Link from "next/link";
import { useState } from "react";




export default function Benefits() {
    const [step, setStep] = useState<number>();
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
                        <div className="w-[698px] mb-[12px] text-[#EBEEF2] flex " onMouseEnter={() => { setStep(1) }}>
                            <div className={`mr-[24px] p-[24px] w-[277px] rounded-xl flex cursor-pointer ${step === 1 ? "bg-gradient-to-r bg-[#4E7C96] from-[#19314E] " : "bg-[#AEBED0]"}`}>
                                <h1 className="text-[30px] font-semibold mr-[10px]">01</h1>
                                <p className="font-semibold">Easily integrate with Medical Aid Systems</p>
                            </div>
                            {step === 1 && <p className="w-[385px] text-[#19314E]">Simplify insurance claims processing and billing for efficient reimbursement.</p>}
                        </div>
                        <div className="w-[698px] mb-[12px] text-[#EBEEF2] flex" onMouseEnter={() => { setStep(2) }}>
                            <div className={`mr-[24px] p-[24px] w-[277px] ${step === 2 ? "bg-gradient-to-r bg-[#4E7C96] from-[#19314E] " : "bg-[#AEBED0]"} rounded-xl flex cursor-pointer`}>
                                <h1 className="text-[30px] font-semibold mr-[10px]">02</h1>
                                <p className="font-semibold">Enhance your patient experience</p>
                            </div>
                            {step === 2 && <p className="w-[385px] text-[#19314E]">Provide online appointment booking, secure messaging for communication, access to medical records, and personalized care to improve satisfaction and engagement.</p>}
                        </div>
                        <div className="w-[698px] mb-[12px] text-[#EBEEF2] flex" onMouseEnter={() => { setStep(3) }}>
                            <div className={`mr-[24px] p-[24px] w-[277px] ${step === 3 ? "bg-gradient-to-r bg-[#4E7C96] from-[#19314E] " : "bg-[#AEBED0]"} rounded-xl flex cursor-pointer`}>
                                <h1 className="text-[30px] font-semibold mr-[10px]">03</h1>
                                <p className="font-semibold">Get a good performance indication of your practice</p>
                            </div>
                            {step === 3 && <p className="w-[385px] text-[#19314E]">Analyze key metrics, track financial performance and monitor patient satisfaction for informed decision-making and practice improvement.</p>}
                        </div>
                        <div className="w-[698px] mb-[12px] text-[#EBEEF2] flex" onMouseEnter={() => { setStep(4) }}>
                            <div className={`mr-[24px] p-[24px] w-[277px] ${step === 4 ? "bg-gradient-to-r bg-[#4E7C96] from-[#19314E] " : "bg-[#AEBED0]"} rounded-xl flex cursor-pointer`}>
                                <h1 className="text-[30px] font-semibold mr-[10px]">04</h1>
                                <p className="font-semibold">Never lose clinical notes with our notes application</p>
                            </div>
                            {step === 4 && <p className="w-[385px] text-[#19314E]">Securely store and access comprehensive patient information, ensuring accurate documentation and continuity of care.</p>}
                        </div>
                        <div className="w-[698px] mb-[12px] text-[#EBEEF2] flex" onMouseEnter={() => { setStep(5) }}>
                            <div className={`mr-[24px] p-[24px] w-[277px] ${step === 5 ? "bg-gradient-to-r bg-[#4E7C96] from-[#19314E] " : "bg-[#AEBED0]"} rounded-xl flex cursor-pointer`}>
                                <h1 className="text-[30px] font-semibold mr-[10px]">05</h1>
                                <p className="font-semibold">Generate Medical Documents</p>
                            </div>
                            {step === 5 && <p className="w-[385px] text-[#19314E]">Streamline appointment scheduling, optimize staff and resource allocation, reduce no-shows, and improve patient satisfaction with efficient and user-friendly booking management tools.</p>}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}