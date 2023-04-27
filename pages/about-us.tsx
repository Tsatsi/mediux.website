
import Matter from "components/Matter"
import Questions from "components/Questions"
import Navbar from "components/Navbar"
import Footer from "components/Footer"
import Header from "components/Header"
import Title from "components/Title"
import StarIcon from "components/icons/StarIcon"

export default function AboutUs() {
    return (
        <div>
            <section>
                <Navbar />
            </section>
            <section className="flex justify-center h-52 sm:h-80" style={{ backgroundColor: "#F8F9FE" }}>
                <Header />
            </section>
            <Title text="Why User Experience Medical matters to us" />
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