import Help from "components/Help"
import Navbar from "../components/Navbar"
import HowItWorks from "components/HowItWorks"

export default function Home() {
  return (
    <>
    <section className="border-b">
      <Navbar/>
    </section>
    <section>
      <Help/>
    </section>
    <div>
      <HowItWorks/>
    </div>
    </>
    
  )
}
