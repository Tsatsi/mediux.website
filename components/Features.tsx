import data from "data/features.json"
import Card from "./Card";
import GridContainer from "./GridContainer";

interface Data {
    title: string;
    text: string;
    icon: string
}
export default function Features() {
    return (
        <div className="lg:h-4/5 lg:w-9/12">
            <div className="h-28 mb-3 flex justify-center items-center">
                <h1 className="text-center font-bold text-xl w-9/12 lg:text-4xl lg:w-5/12">Features</h1>
            </div>
            <GridContainer>
                {data.map((data: Data, index: number) => {
                    return (
                        <Card key={index} title={data.title} text={data.text} icon={data.icon} />
                    )
                })}
            </GridContainer>
        </div>
    )
}