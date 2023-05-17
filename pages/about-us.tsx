
import Matter from "components/Matter"
import Questions from "components/Questions"
import Navbar from "components/Navbar"
import Footer from "components/Footer"
import Header from "components/Header"
import RequestButton from "components/RequestButton"
import Head from "next/head"

export default function AboutUs() {
    return (
        <div>
            <Head>
                <title>About-us</title>
            </Head>
            <section className="border-b sticky top-0 lg:static z-50 bg-white">
                <Navbar />
            </section>
            <section className="flex justify-center h-52 sm:h-80" style={{ backgroundColor: "#F8F9FE" }}>
                <Header />
            </section>
            <section className="flex lg:h-96 justify-center items-center">
                <Matter />
            </section>
            <section className="flex justify-center h-32 items-center">
                <RequestButton />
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