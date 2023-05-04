import slides from "data/insights.json"
import SliderCard from "./SliderCard"
import LeftArrow from "./icons/LeftArrow"
import RightArrow from "./icons/RightArrow"
import { useRef } from "react"

export default function Slider() {
    const ref = useRef<HTMLDivElement>(null)

    function leftScroll(scrollOffset: number) {
        console.log(ref.current?.scrollLeft)
        if (ref.current)
            ref.current.scrollLeft += scrollOffset;

    }
    function rightScroll(scrollOffset: number) {
        if (ref.current)
            ref.current.scrollLeft -= scrollOffset;

    }


    return (
        <div className="w-10/12">
            <div className="flex justify-end mb-4">
                <div onClick={() => { leftScroll(500) }}>
                    <LeftArrow width={50} />
                </div>
                <div onClick={() => { rightScroll(500) }}>
                    <RightArrow />
                </div>
            </div>
            <div ref={ref} className="overflow-scroll whitespace-nowrap scroll-smooth">
                {
                    slides.map((slide, index) => {
                        return (
                            <SliderCard title={slide.title} image={slide.icon} date={slide.date} author={slide.author} index={index} />
                        )
                    })
                }
            </div>
        </div>
    )
}