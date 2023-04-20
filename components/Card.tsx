import Image from "next/image"
interface Props{
    title: string;
    text: string;
    image: string;
    flex?: boolean
}

export default function Card( {title, text, image, flex}: Props){
    return(
        <div className={`flex mt-4 px-4 ${ flex === true ?  "sm:flex-col":''} `}>
            <div>
                <Image src={image} width={40} height={60} alt=""/>
            </div>
            <div className="w-fit px-2">
                <h1 className="font-bold mb-2">{title}</h1>
                <p className="sm:w-9/12">{text}</p>
            </div>
        </div>
    )
}