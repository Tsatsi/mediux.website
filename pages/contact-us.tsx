import ContactForm from "components/ContactForm";
import Footer from "components/Footer";
import Navbar from "components/Navbar";
import Head from "next/head"

export default function Contact() {
    return (
        <div>
            <Head>
                <title>Contact us</title>
            </Head>
            <section className="border-b sticky top-0 lg:static z-50 bg-white">
                <Navbar />
            </section>
            <section>
                <ContactForm />
            </section>
            <section>
                <Footer />
            </section>
        </div>
    )
}