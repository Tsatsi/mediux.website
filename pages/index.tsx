import Help from "components/Help"
import Navbar from "../components/Navbar"
import HowItWorks from "components/HowItWorks"
import Subscribe from "components/Subscribe"
import Footer from "components/Footer"

export default function Home() {
  return (
    <>
    <section className="border-b">
      <Navbar/>
    </section>
    <section>
      <Help/>
    </section>
    <section>
      <HowItWorks/>
    </section> 
    <section>
      <Subscribe/>
    </section>
    <Footer/>
    </>
    
  )
}
