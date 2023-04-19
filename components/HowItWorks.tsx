import data from "data/how-it-works.json"
import HowItWorksCard from "./HowItWorksCard"

interface Data{
    title:string;
    message: string;
    image: string;
}
export default function HowItWorks(){
    return(
        <div>
            <h1 className="font-bold text-2xl pt- w-full sm:text-3xl flex items-center justify-center"style={{height:"87px"}}>How it works</h1>
            <div className="flex justify-center">
                <div className="sm:grid sm:grid-cols-3 w-9/12">
                    {data.map((data: Data)=>{
                        return(
                            <HowItWorksCard title={data.title} message={data.message} image={data.image}/>
                        )
                    })}
                </div>
            </div>   
        </div>
    )
}