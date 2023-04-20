import Image from "next/image"
import Card from "./Card"
import GridContainer from "./GridContainer"
import data from 'data/matter.json'

interface Data{
    title:string;
    text:string;
    image:string;
}

export default function Matter(){
    return(
        <GridContainer>
            {data.map((data: Data)=>{
                return(
                    <Card title={data.title} text={data.text} image={data.image}/>
                )
            })}
        </GridContainer>
    )
}