import Image from "next/image"
import Button from "./Button"
export default function Header(){
    return(
        <div className="w-11/12 sm:w-9/12 sm:grid sm:grid-cols-2 items-center">
            <div>
                <header>
                    <h1 className="font-bold text-xl pt-5 sm:text-6xl">Practice management software designed by docters</h1>
                    <p className="mt-4">
                        Amet minim mollit non deserunt ullamco est sit aliqua 
                        dolor do amet sint. Velit officia consequat duis enim velit mollit.
                    </p>
                </header>
                <Button text="Request a demo" textColor="#ffffff"color="#0B1B50" marginTop={25}/>
            </div>
            <div className="">
                <Image src="/img/health-worker.png" width={750} height={670} alt="health-worker"/>
            </div>
        </div>
    )
}