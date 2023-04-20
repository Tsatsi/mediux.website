
import Matter from "components/Matter"
import Questions from "components/Questions"
import Navbar from "components/Navbar"
import Footer from "components/Footer"
import Header from "components/Header"

export default function AboutUs () {
    return(
        <div>
            <section>
                <Navbar/>
            </section>
            <section>
                <Header/>
            </section>
            <section className="flex justify-center">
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