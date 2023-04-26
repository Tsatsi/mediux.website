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
        <TwoColumnsContainer>
            <div>
                {data.map((data: Data) => {
                    return (
                        <Card title={data.title} icon={data.icon} text={data.text} />
                    )
                })}
            </div>
            <div className="p-4">
                <Image src="/img/old-man.png" width={500} height={500} alt="" />
            </div>
        </TwoColumnsContainer>
    )
}