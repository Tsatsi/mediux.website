import Image from "next/image"
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Scrollbar, A11y } from 'swiper';

import 'swiper/css';
import 'swiper/css/navigation';
import "swiper/css/pagination"
import 'swiper/css/scrollbar'

interface Data {
    title: string;
    date: string;
    image: string;
    author: string;
}
const data = [
    {
        "title": "Sign up your medical practice",
        "date": "10 August 2000",
        "author": "Thabo Kofa",
        "image": "/img/lab.png"
    },
    {
        "title": "Enhance your patient experience",
        "date": "8 June 2020",
        "author": "Thabo Kofa",
        "image": "/img/old-man.png"
    },
    {
        "title": "Get a good performance indication of your practice",
        "date": "8 January 1994",
        "author": "Thabo Kofa",
        "image": "/img/lab.png"
    },
    {
        "title": "Get a good performance indication of your practice",
        "date": "4 March 2001",
        "author": "Thabo Kofa",
        "image": "/img/lab.png"
    }
]


export default function Swipe() {
    return (
        <div className="sm:w-9/12 w-11/12">
            <div className="hidden lg:block">
                <Swiper
                    modules={[Navigation, Pagination, Scrollbar, A11y]}
                    spaceBetween={0}
                    slidesPerView={3}
                    navigation
                >
                    {data.map((data: Data) => {
                        return (
                            <SwiperSlide >
                                <div className="ml-10 mt-10 h-3/6 overflow-hidden">
                                    <div className="h-72 overflow-hidden">
                                        <Image src={data.image} width={400} height={200} alt="old man" />
                                    </div>
                                    <div>
                                        <h1 className="font-bold mt-4 mb-2">{data.title}</h1>
                                        <div>
                                            <span>{data.date}</span>
                                            <span className="ml-10">By {data.author}</span>
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                        )
                    })}
                </Swiper>
            </div>
            <div className="sm:hidden">
                <Swiper
                    modules={[Navigation, Pagination, Scrollbar, A11y]}
                    spaceBetween={0}
                    slidesPerView={1}
                    navigation
                >
                    {data.map((data: Data) => {
                        return (
                            <SwiperSlide >
                                <div className="mt-10 h-4/6 overflow-hidden">
                                    <div className="h-72 pt-12 overflow-hidden">
                                        <Image src={data.image} width={400} height={200} alt="old man" />
                                    </div>
                                    <div>
                                        <h1 className="font-bold mt-4 mb-2">{data.title}</h1>
                                        <div>
                                            <span>{data.date}</span>
                                            <span className="ml-10">By {data.author}</span>
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                        )
                    })}
                </Swiper>
            </div>
            <div className="hidden md:block lg:hidden">
                <Swiper
                    modules={[Navigation, Pagination, Scrollbar, A11y]}
                    spaceBetween={10}
                    slidesPerView={2}
                    navigation
                >
                    {data.map((data: Data) => {
                        return (
                            <SwiperSlide >
                                <div className="mt-10 h-4/6 overflow-hidden">
                                    <div className="h-72 pt-12 overflow-hidden">
                                        <Image src={data.image} width={400} height={200} alt="old man" />
                                    </div>
                                    <div>
                                        <h1 className="font-bold mt-4 mb-2">{data.title}</h1>
                                        <div>
                                            <span>{data.date}</span>
                                            <span className="ml-10">By {data.author}</span>
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                        )
                    })}
                </Swiper>
            </div>
        </div>
    );
}
