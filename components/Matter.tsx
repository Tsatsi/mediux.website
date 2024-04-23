import Card from "./Card"
import data from 'data/matter.json'

interface Data {
    title: string;
    text: string;
    icon: string;
}

export default function Matter() {
    return (
        <div className="flex justify-center my-[80px]">
            <div className="lg:w-[1240px] md:h-[800px] lg:h-[604px] flex  flex-col justify-center bg-[#EBEEF2] rounded-xl">
                <h1 className="text-[28px] text-center mb-[90px]">Why Medical <span className="text-[#437C9D]">User Experience</span> Matters to us</h1>
                <div className="md:px-4 lg:px-0 md:grid md:grid-cols-2 lg:flex md:gap-[24px] lg:gap-x-[24px] justify-center">
                    {data.map((data: Data) => {
                        return (
                            <Card key={data.title} title={data.title} text={data.text} icon={data.icon} />
                        )
                    })}
                </div>

            </div>
        </div>
    )
}