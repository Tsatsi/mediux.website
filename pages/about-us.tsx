
import Matter from "components/Matter"
import Questions from "components/Questions"
import Navbar from "components/Navbar"
import Footer from "components/Footer"
import Header from "components/Header"
import RequestButton from "components/RequestButton"
import Head from "next/head"
import NavigationBar from "components/NavigationBar"

export default function AboutUs() {
    return (
        <div>
            <Head>
                <title>About-us</title>
            </Head>
            <section className="border-b sticky top-0 lg:static z-50 bg-white">
                <NavigationBar />
            </section>
            <section className="flex justify-center bg-[#F8F9FE]">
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