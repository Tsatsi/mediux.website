import Navbar from "components/Navbar"
import Image from "next/image"

export default function Blog(){
    return(
        <>
        <section>
            <Navbar/>
        </section>
        <section className="flex flex-col items-center">
            <header className="flex justify-center">
                <h1 className="font-bold text-center text-xl sm:text-3xl sm:w-8/12">Get the latest medical practice efficiency insights delivered straight to your inbox</h1>
            </header>
            <div className="w-11/12 relative sm:w-7/12">
                <form method="POST">
                    <input placeholder="Enter your password" className="border rounded-xl w-full pl-3" style={{height:"55px"}}></input>  
                    <button type="submit" className="absolute right-0 bottom-0 mb-2 mr-2 sm:hidden"><Image src="/img/blue-arrow.svg" width={40} height={40} alt="button"/></button>   
                    <button type="submit" className="absolute right-0 bottom-0 mb-2 mr-2 text-white rounded hidden sm:block px-2" style={{backgroundColor: "#0B1B50", width:"220px", height:"40px"}}>Subscribe to our newsletter</button> 
                </form>         
            </div>      
        </section>
        </>
    )
}