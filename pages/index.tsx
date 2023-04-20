import Help from "components/Help"
import Navbar from "../components/Navbar"
import HowItWorks from "components/HowItWorks"
import Subscribe from "components/Subscribe"
import Footer from "components/Footer"
import Features from "components/Features"
import Title from "components/Title"

export default function Home() {
  return (
    <>
    <section className="border-b">
      <Navbar/>
    </section>
    <Title text="Features"/>
    <section className="flex justify-center">
      <Features/>
    </section>   
    <Title text="MediUX will help you..."/>
    <section className="flex justify-center">
      <Help/>
    </section>
    <Title text="How it Works"/>
    <section className="flex justify-center">
      <HowItWorks/>
    </section> 
    <section>
      <Subscribe/>
    </section>
    <Footer/>
    </>
    
  )
}
