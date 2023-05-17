import Link from "next/link"
import Image from "next/image"
interface Props {
    title: string;
    summary: string;
    image: string;
    date: string;
    author: string;
    id: number;
}
export default function SliderCard({ title, summary, image, date, author, id }: Props) {
    return (
        <div className="inline-flex lg:inline-block">
            <div key={id} className="mx-5 lg:mx-2">
                <Link href={`/blog/${title}?id=${id}`}>
                    <div className="h-[350px] w-[300px]  lg:h-[400px] lg:w-[450px] lg:bg-cover">
                        <div className="relative">
                            <div className="text-white hidden  bg-primary-blue  opacity-0 hover:opacity-100 transition duration-300 scale-y-150 rounded-xl absolute bottom-0 top-0 left-0 right-0 lg:block lg:w-[450px] lg:mt-[82px] lg:h-[327px] ">
                                <h1 className="font-bold mt-28 ml-3 lg:ml-10 scale-y-75 lg:mt-12 w-9/12 whitespace-pre-wrap">{title}</h1>
                                <p className="whitespace-pre-wrap text-grey w-9/12 ml-3 lg:ml-10 scale-y-75">{summary.substring(0, 199)}...</p>
                                <h1 className="ml-3 mb-4 scale-y-75 lg:ml-10 w-1/12"><Link href={`/blog/${title}?id=${id}`}>Read more</Link></h1>
                                <div className="flex">
                                    <h1 className="text-grey ml-3 scale-y-75 lg:ml-10">{date}</h1><h1 className="text-grey ml-10 scale-y-75">By {author}</h1>
                                </div>
                            </div>
                            <img src={image} className="h-[350px] w-[400px] rounded-xl lg:w-[450px] lg:h-[400px] " />
                        </div>
                    </div>
                    <h1 className="font-bold text-primary-blue mt-8 mb-2 whitespace-pre-wrap ml-2 w-[200px] lg:w-[440px]"><Link href={`/blog/${title}?id=${id}`}>{title}</Link></h1>
                    <div className="ml-2 flex">
                        <h1 className="text-grey">{date}</h1><h1 className="text-grey ml-10">By {author}</h1>
                    </div>
                </Link>
            </div>
        </div>

    )
}
