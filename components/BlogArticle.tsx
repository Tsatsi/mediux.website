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
        "image": "/img/lab.png",
        "author": "Nketsi"
    },
    {
        "title": "Please forgive me",
        "date": "9 January 2021",
        "image": "/img/old-man.png",
        "author": "Thabiso"
    },
    {
        "title": "I can't stop loving you",
        "date": "9 January 2021",
        "image": "/img/old-man.png",
        "author": "Thabiso"
    }
]

export default function BlogArticle() {
    return (
        <div className="hidden sm:grid sm:grid-cols-2 gap-4" style={{ width: "1080px" }}>
            <div className="relative">
                <img src="/img/lab.png" className="object-cover rounded" style={{ height: "550px" }} />
                <h1 className="font-bold bg-white absolute bottom-0 w-9/12 h-12"></h1>
                <span className="absolute mt-2">8 June 2020</span>
                <span className="absolute mt-2 ml-32">By Nketsi</span>
            </div>
        </div>
    )
}