import Image from "next/image"
import data from "data/help-data.json"
import Helper from "./Helper"

export default function Help(){
    return(
        <div>
            <h1 className="font-bold text-2xl w-full sm:text-3xl flex items-center justify-center"style={{height:"87px"}}>MediUX will help you...</h1>
        <div className="flex flex-col justify-center items-center">
            <div className="w-11/12 sm:grid sm:grid-cols-2 sm:w-9/12">
                <Helper/>
                <div className="mt-8">
                    <Image src="/img/old-man.png" width={490} height={470} alt=""/>
                </div>
            </div>
        </div>
    </div>
    )
}