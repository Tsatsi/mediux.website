import Card from "./Card"
import GridContainer from "./GridContainer"
import data from 'data/matter.json'

interface Data {
    title: string;
    text: string;
    icon: string;
}

export default function Matter() {
    return (
        <div className="lg:h-4/5 lg:w-9/12">
            <div className="h-28 mb-3 flex justify-center items-center">
                <h1 className="text-center font-bold text-xl w-9/12 lg:text-4xl lg:w-5/12">Why Medical <span style={{ color: "#576CBC" }}>User Experience</span> Matters to us</h1>
            </div>
            <GridContainer>
                {data.map((data: Data) => {
                    return (
                        <Card key={data.title} title={data.title} text={data.text} icon={data.icon} />
                    )
                })}
            </GridContainer>
        </div>
    )
}