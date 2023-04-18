
import Matter from "components/Matter"
import Questions from "components/Questions"
import Navbar from "components/Navbar"
import Footer from "components/Footer"

export default function AboutUs () {
    return(
        <div>
            <section>
                <Navbar/>
            </section>
            <section>
                <Matter/>
            </section>
            <section>
                <Questions/>
            </section>
            <section>
                <Footer/>
            </section>
        </div>
    )
}