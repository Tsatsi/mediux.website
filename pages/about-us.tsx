
import Matter from "components/Matter"
import Questions from "components/Questions"
import Navbar from "components/Navbar"
import Footer from "components/Footer"
import Header from "components/Header"
import Title from "components/Title"

export default function AboutUs() {
    return (
        <div>
            <section>
                <Navbar />
            </section>
            <section className="flex justify-center">
                <Header />
            </section>
            <Title text="Why Medical matters to us" />
            <section className="flex justify-center">
                <Matter />
            </section>
            <section>
                <Questions />
            </section>
            <section>
                <Footer />
            </section>
        </div>
    )
}