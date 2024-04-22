import { useState } from "react";

interface Props {
    itemNumber: string,
    title: string,
    index: number,
    description: string
}

export default function BenefitsCard({ itemNumber, index, title, description }: Props) {
    const [step, setStep] = useState(0);
    return (
        <div className="w-[698px] mb-[12px] text-[#EBEEF2] flex" onMouseEnter={() => { setStep(index) }}>
            <div className="mr-[24px] p-[24px] w-[277px] bg-[#AEBED0] rounded-xl flex cursor-pointer">
                <h1 className="text-[30px] font-semibold mr-[10px]">{itemNumber}</h1>
                <p>{title}</p>
            </div>
            {step === index && <p className="w-[385px]">{description}</p>}
        </div>
    )
}