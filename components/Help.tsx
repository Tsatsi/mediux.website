import Image from "next/image"
import data from "data/help-data.json"
import Card from "./Card"
import TwoColumnsContainer from "./TwoColumnsContainer";

interface Data {
    title: string;
    text: string;
    icon: string
}

export default function Help() {
    return (
        <div className="lg:w-9/12">
            <div className="h-28 mb-3 flex justify-center items-center">
                <h1 className="text-center font-bold text-xl w-9/12 lg:text-4xl lg:w-5/12">MediUX will help you...</h1>
            </div>
            <TwoColumnsContainer>
                <div>
                    {data && data.map((data: Data, index: number) => {
                        return (
                            <Card key={index} title={data.title} icon={data.icon} text={data.text} />
                        )
                    })}
                </div>
                <div className="p-4">
                    <Image src="/img/old-man.png" width={500} height={500} alt="" />
                </div>
            </TwoColumnsContainer>
        </div>
    )
}