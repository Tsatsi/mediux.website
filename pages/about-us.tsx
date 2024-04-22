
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
            <NavigationBar />
            <Header />
            <Matter />
            <Footer />
        </div>
    )
}