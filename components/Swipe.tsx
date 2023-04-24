import Image from "next/image"
import { Virtual } from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/virtual';

export default () => {
  // Create array with 1000 slides
  const slides = Array.from({ length: 4 }).map(
    (el, index) => `Slide ${index + 1}`
  );

  return (
    <div className="w-9/12">
        <Swiper modules={[Virtual]} spaceBetween={0} slidesPerView={3} virtual>
        {slides.map((slideContent, index) => (
            <SwiperSlide key={slideContent} virtualIndex={index}>
                <Image src="/img/old-man.png" width={400} height={800} alt="old man"/>
                <div>
                    <h1 className="font-bold mt-4 mb-2">How to use MediUX to reduce the risk of litigation</h1>
                    <div>
                        <span>8 June 2023</span>
                        <span className="ml-10">By Nketsi sekholokoe</span>
                    </div>
                </div>
            </SwiperSlide>
        ))}
        </Swiper>
        
    </div>
  );
};