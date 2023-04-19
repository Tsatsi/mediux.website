import Image from "next/image"
export default function Header(){
    return(
        <header>
            <div className="flex justify-center">
            <div className="flex flex-col justify-center sm:grid sm:grid-cols-2 sm:w-9/12 sm:items-center">
                <div className="flex flex-col items-center sm:items-start">
                    <div className="w-11/12">
                        <h1 className="font-bold text-xl pt-5 sm:text-6xl">Practice management software designed by docters</h1>
                        <p className="mt-4">
                            Amet minim mollit non deserunt ullamco est sit aliqua 
                            dolor do amet sint. Velit officia consequat duis enim velit mollit.
                        </p>
                        <button className="text-white rounded mb-5 mt-5" style={{width:"142px", height:"32px", backgroundColor:"#0B1B50"}}>Request Demo</button>
                    </div>
                </div>
                <div className="flex justify-center">
                    <div className="w-11/12 flex justify-center ml-10"> 
                        <div className=" w-10/12">
                        <Image src="/img/health-worker.png" width={750} height={670} alt="health-worker"/>
                        </div>
                    </div>
                </div>
            </div>
            </div>
        </header>
    )
}