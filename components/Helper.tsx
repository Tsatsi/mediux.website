import data from "data/help-data.json"
import Image from "next/image"

export default function(){
    return(
        <div>
            {data.map((data: any)=>{
                    return(
                        <div className="flex mt-5">
                            <div className="pr-2">
                                <Image src={data.image} width={60} height={80} alt="tick"/>
                            </div>
                            <div className="text-gray-500">
                                <h1 className="text-black font-bold mb-1">{data.title}</h1>
                                <p className="sm:w-9/12">{data.message}</p>
                            </div>
                        </div>
                    )
                })}
        </div>
    )
}