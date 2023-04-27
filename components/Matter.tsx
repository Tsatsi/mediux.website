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
        <GridContainer>
            {data.map((data: Data) => {
                return (
                    <Card title={data.title} text={data.text} icon={data.icon} />
                )
            })}
        </GridContainer>
    )
}