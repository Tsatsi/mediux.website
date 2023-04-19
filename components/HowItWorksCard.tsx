import Image from "next/image"
interface Props {
    title: string;
    message: string;
    image: string;

}
export default function HowItWorksCard({ title, message, image}: Props){
    return(
        <div className="">
            <div className="flex  sm:flex-col mt-5">
                <div className="pr-2">
                    <Image src={image} width={60} height={60} alt="tick"/>
                </div>
                <div className="text-gray-500">
                    <h1 className="text-black font-bold mb-1">{title}</h1>
                    <p className="sm:w-9/12">{message}</p>
                </div>
            </div>
        </div>
    )
}