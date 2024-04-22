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
            <div className="w-[1240px] h-[604px] flex  flex-col justify-center bg-[#EBEEF2] rounded-xl">
                <h1 className="text-[28px] text-center mb-[90px]">Why Medical <span className="text-[#437C9D]">User Experience</span> Matters to us</h1>
                <div className="flex gap-x-[24px] justify-center">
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