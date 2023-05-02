import data from "data/how-it-works.json"
import GridContainer from "./GridContainer";
import Card from "./Card";

interface Data {
    title: string;
    text: string;
    icon: string;
}
export default function HowItWorks() {
    return (
        <div className="lg:h-4/5 lg:w-9/12">
            <div className="h-28 mb-3 flex justify-center items-center">
                <h1 className="text-center font-bold text-xl w-9/12 lg:text-4xl lg:w-5/12">How it works</h1>
            </div>
            <GridContainer>
                {data.map((data: Data) => {
                    return (
                        <Card title={data.title} text={data.text} icon={data.icon} flex={true} />
                    )
                })}
            </GridContainer>
        </div>
    )
}