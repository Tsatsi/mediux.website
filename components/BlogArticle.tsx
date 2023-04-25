import Image from "next/image"

interface Data {
    title: string, 
    date: string, 
    image: string, 
    author: string
}

const data = [
    {
        "title": "What do you mean", 
        "date": "8 December 2021", 
        "image":"/img/lab.png", 
        "author": "Nketsi"
    }, 
    {
        "title": "Don't leave me alone", 
        "date": "9 January 2021", 
        "image":"/img/old-man.png", 
        "author": "Thabiso"
    }, 
    {
        "title": "Don't leave me alone", 
        "date": "9 January 2021", 
        "image":"/img/old-man.png", 
        "author": "Thabiso"
    }
]

export default function BlogArticle(){
    return(
        <div className="flex justify-center">
            <div className="sm:hidden w-11/12">
            {data.map((data: Data)=>{
                return(
                    <div className="mt-10">
                        <img className="rounded h-80 w-full object-cover"src={data.image}></img>
                            <div>
                                <h1 className="font-bold w-9/12 mb-2 mt-2 ">{data.title}</h1>
                                <span className="mr-5">{data.date}</span>
                                <span>By {data.author}</span>
                            </div>
                    </div>
                )
            })}
            </div>

       
            <div className="hidden sm:grid sm:grid-cols-2 gap-4" style={{width: "1080px"}}>
                    <div className="relative">
                        <img src="/img/lab.png" className="object-cover rounded" style={{height:"550px"}}/>
                        <h1 className="font-bold bg-white absolute bottom-0 w-9/12 h-12">The More Important the Work, the More Important the Rest</h1>
                        <span className="absolute mt-2">8 June 2020</span>
                        <span className="absolute mt-2 ml-32">By Nketsi</span>
                    </div>
                <div>
                    <div className="relative mb-10">
                        <img src="/img/lab.png" className="h-64 object-cover object-top w-full rounded"/>
                        <h1 className="w-9/12 font-bold absolute bg-white bottom-0">The More Important the Work, the More Important the Rest</h1>
                        <span className="absolute mt-2">8 June 2020</span>
                        <span className="absolute mt-2 ml-32">By Nketsi</span>
                    </div>
                    <div className="relative">
                        <h1 className="w-9/12 font-bold absolute bg-white bottom-0">The More Important the Work, the More Important the Rest</h1>
                        <img src="/img/lab.png" className="h-64 object-cover object-top w-full rounded"/>
                        <span className="absolute mt-2">8 June 2020</span>
                        <span className="absolute mt-2 ml-32">By Nketsi</span>
                    </div>
                </div>
            </div>
            
        </div>
    )
}