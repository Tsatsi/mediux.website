import ContactForm from "components/ContactForm";
import Footer from "components/Footer";
import Navbar from "components/Navbar";

export default function Contact() {
    return (
        <div>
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