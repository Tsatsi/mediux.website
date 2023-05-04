import Image from "next/image"
interface Props {
    title: string;
    image: string;
    date: string;
    author: string;
    index: number;
}
export default function SliderCard({ title, image, date, author, index }: Props) {
    return (
        <div key={index} className="inline-block mr-4 w-[400x]">
            <div className="mb-2 overflow-hidden rounded-xl">
                <Image src={image} width={500} height={500} alt="" />
            </div>
            <div className="mt-4 text-grey">
                <h1 className="font-bold text-xl text-primary-blue mb-2">{title}</h1>
                <span className="text=grey mt-6">{date}</span><span className="ml-10">By{author}</span>
            </div>
        </div>
    )
}