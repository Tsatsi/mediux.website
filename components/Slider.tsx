import slides from "data/insights.json"
import SliderCard from "./SliderCard"
import LeftArrow from "./icons/LeftArrow"
import RightArrow from "./icons/RightArrow"
import { useRef } from "react"

export default function Slider(data: any) {
    const slides = data.data.data
    const ref = useRef<HTMLDivElement>(null)
    function leftScroll(scrollOffset: number) {
        if (ref.current)
            ref.current.scrollLeft -= scrollOffset;
    }

    function rightScroll(scrollOffset: number) {
        if (ref.current)
            ref.current.scrollLeft += scrollOffset;
    }


    return (
        <div className="w-10/12 relative">
            <div className="flex justify-between mb-4">
                <h1 className="font-bold text-[#0B0A33] text-xl lg:text-4xl">Recent Insights</h1>
                <div className="flex ">
                    <div className="mr-4" onClick={() => { leftScroll(351) }}>
                        <LeftArrow width={50} />
                    </div>
                    <div onClick={() => { rightScroll(351) }}>
                        <RightArrow />
                    </div>
                </div>
            </div>

            <div ref={ref} className="overflow-scroll whitespace-nowrap scroll-smooth">
                {slides && slides.map((slide: any, index: number) => {
                    return (
                        <SliderCard key={index} title={slide.attributes.title} descriptionSummary={slide.attributes.descriptionSummary} date={slide.attributes.date} author={slide.attributes.author} image={`http://127.0.0.1:1337${slide.attributes.image.data.attributes.url}`} id={slide.id} />

                    )
                })}
            </div>
        </div>
    )
}
