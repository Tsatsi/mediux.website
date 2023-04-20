import Image from "next/image"
interface Props {
    title: string;
    message: string;
    image: string;

}
export default function HowItWorksCard({ title, message, image}: Props){
    return(
        <div className="flex justify-center sm:flex-col">
            <div className="w-6/12">
                <Image src={image} width={100} height={60} alt=""/>
            </div>
            <div className="pt-5 sm:pt-0 sm:h-36">
                <h1 className="font-bold text-xl">{title}</h1>
                <p>{message}</p>
            </div>
        </div>
    )
}