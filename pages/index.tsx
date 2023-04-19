import Help from "components/Help"
import Navbar from "../components/Navbar"

export default function Home() {
  return (
    <>
    <section className="border-b">
      <Navbar/>
    </section>
    <section>
      <Help/>
    </section>
    </>
    
  )
}
