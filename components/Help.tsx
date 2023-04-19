import Image from "next/image"
import helpData from "data/help-data.json"
import Helper from "./Helper"

interface Data {
    title:string;
    message:string;
    image:string
}

export default function Help(){
    return(
        <div>
            <h1 className="font-bold text-2xl w-full sm:text-3xl flex items-center justify-center"style={{height:"87px"}}>MediUX will help you...</h1>
        <div className="flex flex-col justify-center items-center">
            <div className="w-11/12 sm:grid sm:grid-cols-2 sm:w-9/12">
                <div>
                    {helpData.map((data: Data)=>{
                        return(
                            <Helper title={data.title} image={data.image} message={data.message}/>
                        )
                    })}
                </div>
                <div className="mt-8">
                    <Image src="/img/old-man.png" width={490} height={470} alt=""/>
                </div>
            </div>
        </div>
    </div>
    )
}