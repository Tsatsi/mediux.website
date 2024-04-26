import Link from 'next/link'
import { useState } from 'react'
import { ChevronUp, ChevronDown } from 'lucide-react';


interface AccordionProps {
    title: string;
    description: string;
}

export default function Accordion({ title, description }: AccordionProps) {
    const [isAccordionOpen, setIsAccordionOpen] = useState<boolean>(false)
    return (
        <div className="border p-4 rounded-2xl my-2">
            <button onClick={() => { setIsAccordionOpen(!isAccordionOpen) }} className=" w-full flex justify-between items-center">
                <span >{title}</span>{isAccordionOpen ? <span className="text-[30px]"><ChevronUp /></span> : <span className="text-[24px]"><ChevronDown /></span>}
            </button>
            <div className={`grid overflow-hidden transition-all ease-in-out duration-500 ${isAccordionOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                <div className="overflow-hidden">
                    <p className="text-[12px]">
                        {description}
                    </p>
                </div>
            </div>
        </div>
    )
}