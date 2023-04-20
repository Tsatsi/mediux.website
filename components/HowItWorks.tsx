import data from "data/how-it-works.json"
import GridContainer from "./GridContainer";
import Card from "./Card";

interface Data{
    title:string;
    text: string;
    image: string;
}
export default function HowItWorks(){
    return(
        <GridContainer>
            {data.map((data: Data)=>{
                return(
                    <Card title={data.title} text={data.text} image={data.image} flex={true}/>
                )
            })}
        </GridContainer>
    )
}