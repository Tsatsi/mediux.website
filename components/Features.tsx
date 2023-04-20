import data from "data/features.json"
import Card from "./Card";
import GridContainer from "./GridContainer";
interface Data{
    title:string;
    text:string;
    image:string
}
export default function Features(){
    return (
        <GridContainer>
            {data.map((data: Data)=>{
                return(
                    <Card title={data.title} text={data.text} image={data.image} flex={true}/>
                )
            })}
        </GridContainer>
    )
}