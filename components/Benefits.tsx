import Image from "next/image"
import { useState } from "react";




export default function Benefits() {
    const [step, setStep] = useState<number>(1);
    return (
        <div className="hidden xl:flex justify-center items-center h-[900px]">
            <div className="xl:w-[1240px] flex justify-center">
                <div className="flex justify-between w-11/12">
                    <Image src="/img/iphone.png" width={350} height={300} alt="phone" />
                    <div>
                        <h1 className="text-[28px] font-semibold">You can benefit from <span className="text-[#437C9D]">implementing Mediux</span></h1>
                        <h1 className=" text-[28px] mb-[33px] font-semibold">in your clinic or medical practice in many ways</h1>
                        <div className="w-[698px] mb-[12px] text-[#EBEEF2] flex " onMouseEnter={() => { setStep(1) }}>
                            <div className={`mr-[24px] p-[24px] w-[277px] rounded-xl flex cursor-pointer ${step === 1 ? "bg-gradient-to-r bg-[#4E7C96] from-[#19314E] " : "bg-[#EBEEF2] text-[#AEBED0]"}`}>
                                <h1 className="text-[30px] font-semibold mr-[10px]">01</h1>
                                <p className="font-semibold">Turn complex healthcare data into actionable insights</p>
                            </div>
                            {step === 1 && <ol className="w-[400px] text-[#19314E] list-disc">
                                <li>
                                    Aggregate and analyze patient data from multiple sources
                                </li>
                                <li>
                                    Identify patterns and trends across your patient population
                                </li>
                                <li>
                                    Generate evidence-based treatment recommendations
                                </li>
                                <li>
                                    Monitor treatment effectiveness in real-time
                                </li>
                            </ol>}
                        </div>
                        <div className="w-[698px] mb-[12px] text-[#EBEEF2] flex" onMouseEnter={() => { setStep(2) }}>
                            <div className={`mr-[24px] p-[24px] w-[277px] ${step === 2 ? "bg-gradient-to-r bg-[#4E7C96] from-[#19314E] " : "bg-[#EBEEF2] text-[#AEBED0]"} rounded-xl flex cursor-pointer`}>
                                <h1 className="text-[30px] font-semibold mr-[10px]">02</h1>
                                <p className="font-semibold">Maximize efficiency without compromising care quality</p>
                            </div>
                            {step === 2 && <ol className="w-[385px] text-[#19314E] list-disc">
                                <li>
                                    Optimize scheduling and resource allocation
                                </li>
                                <li>
                                    Track key performance indicators
                                </li>
                                <li>
                                    Identify operational bottlenecks
                                </li>
                                <li>
                                    Automate routine administrative tasks
                                </li>
                            </ol>}
                        </div>
                        <div className="w-[698px] mb-[12px] text-[#EBEEF2] flex" onMouseEnter={() => { setStep(3) }}>
                            <div className={`mr-[24px] p-[24px] w-[277px] ${step === 3 ? "bg-gradient-to-r bg-[#4E7C96] from-[#19314E] " : "bg-[#EBEEF2] text-[#AEBED0]"} rounded-xl flex cursor-pointer`}>
                                <h1 className="text-[30px] font-semibold mr-[10px]">03</h1>
                                <p className="font-semibold">Deliver personalized care at scale</p>
                            </div>
                            {step === 3 && <ol className="w-[385px] text-[#19314E] list-disc">
                                <li>
                                    Create individual patient risk profiles
                                </li>
                                <li>
                                    Predict potential health complications
                                </li>
                                <li>
                                    Generate customized care plans
                                </li>
                                <li>
                                    Track patient engagement and compliance
                                </li>
                            </ol>}
                        </div>
                        <div className="w-[698px] mb-[12px] text-[#EBEEF2] flex" onMouseEnter={() => { setStep(4) }}>
                            <div className={`mr-[24px] p-[24px] w-[277px] ${step === 4 ? "bg-gradient-to-r bg-[#4E7C96] from-[#19314E] " : "bg-[#EBEEF2] text-[#AEBED0]"} rounded-xl flex cursor-pointer`}>
                                <h1 className="text-[30px] font-semibold mr-[10px]">04</h1>
                                <p className="font-semibold">Stay compliant while focusing on what matters most</p>
                            </div>
                            {step === 4 && <ol className="w-[385px] text-[#19314E] list-disc">
                                <li>
                                    Automated compliance monitoring
                                </li>
                                <li>
                                    Real-time alerts for potential issues
                                </li>
                                <li>
                                    Simplified reporting for quality measures
                                </li>
                                <li>
                                    HIPAA-compliant data management
                                </li>
                            </ol>}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}