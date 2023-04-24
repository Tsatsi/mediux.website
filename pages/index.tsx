import Help from "components/Help"
import Navbar from "../components/Navbar"
import HowItWorks from "components/HowItWorks"
import Subscribe from "components/Subscribe"
import Footer from "components/Footer"
import Features from "components/Features"
import Title from "components/Title"
import MainHeader from "components/MainHeader"
import Swipe from "components/Swipe"
import Button from "components/Button"

export default function Home() {
  return (
    <>
    <section className="border-b">
      <Navbar/>
    </section>
    <section className="flex justify-center">
      <MainHeader/>
    </section>
    <section id="features">
    <Title text="Features"/>
      <div className="flex justify-center">
        <Features/>
      </div>
    </section>   
    <Title text="MediUX will help you..."/>
    <section className="flex justify-center">
      <Help/>
    </section>
    <section id="how-it-works">
      <Title text="How it Works"/>
      <div className="flex justify-center">
        <HowItWorks/>
      </div>
    </section> 
    <section className="flex flex-col items-center mt-10">
      <h1 className="font-bold text-xl sm:text-3xl">Running an efficient & profitable</h1>
      <h1 className="my-5 text-xl sm:text-2xl ">practice starts here</h1>
      <Button text="Join eary access" textColor="#fff" color="#0B1B50" marginBottom={20}/>
    </section>
    <section className="flex justify-center">
      <Swipe/>
    </section>
    <section>
      <Subscribe/>
    </section>
    <Footer/>
    </>
    
  )
}
