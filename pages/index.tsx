import Help from "components/Help"
import Navbar from "../components/Navbar"
import HowItWorks from "components/HowItWorks"
import Subscribe from "components/Subscribe"
import Footer from "components/Footer"
import Features from "components/Features"
import Title from "components/Title"
import MainHeader from "components/MainHeader"
import Slider from "components/Slider"
import Button from "components/Button"
import Image from "next/image"

export default function Home() {
  return (
    <>
      <section className="border-b sticky top-0 lg:static z-50 bg-white">
        <Navbar />
      </section>
      <section className="flex justify-center">
        <MainHeader />
      </section>
      <section className="hidden relative sm:block sm:mt-24" style={{ height: "800px" }}>
        <div className="w-full absolute bottom-0 flex justify-center" style={{ backgroundColor: "#0B1B50", height: "50%" }}>
          <div className="w-9/12 absolute bottom-0 flex justify-center mb-32 bg-white">
            <Image src="/img/laptop.png" width={1080} height={900} alt="phone" />
          </div>
        </div>
      </section>
      <section className="sm:hidden relative" style={{ height: "450px" }}>
        <div className="w-full absolute bottom-0 flex justify-center" style={{ backgroundColor: "#0B1B50", height: "200px" }}>
          <div className="w-7/12 absolute bottom-0 flex justify-center">
            <Image src="/img/phone.png" width={226} height={450} alt="phone" />
          </div>
        </div>
      </section>
      <section id="features">
        <Title text="Features" />
        <div className="flex justify-center">
          <Features />
        </div>
      </section>
      <section className="flex justify-center mt-10">
        <Button text="Request a demo" textColor="#ffffff" color="#0B1B50" marginBottom={25} />
      </section>
      <Title text="MediUX will help you..." />
      <section className="flex justify-center">
        <Help />
      </section>
      <section id="how-it-works">
        <Title text="How it Works" />
        <div className="flex justify-center">
          <HowItWorks />
        </div>
      </section>
      <section className="flex flex-col items-center mt-10">
        <h1 className="font-bold text-xl sm:text-3xl">Running an efficient & profitable</h1>
        <h1 className="my-5 text-xl sm:text-2xl ">practice starts here</h1>
        <button type="submit" className="mt-4 rounded text-white" style={{ width: "136px", height: "43px", backgroundColor: "#0B1B50" }}>Join early access</button>
      </section>
      <section className="flex justify-center">
        <Slider />
      </section>
      <section>
        <Subscribe />
      </section>
      <Footer />
    </>

  )
}
