import Help from "components/Help"
import Navbar from "../components/Navbar"
import HowItWorks from "components/HowItWorks"
import Subscribe from "components/Subscribe"
import Footer from "components/Footer"
import Features from "components/Features"
import Title from "components/Title"
import MainHeader from "components/MainHeader"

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
    <section>
      <Subscribe/>
    </section>
    <Footer/>
    </>
    
  )
}
