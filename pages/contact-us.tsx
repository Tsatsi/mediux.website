import ContactForm from "components/ContactForm";
import Footer from "components/Footer";
import Modal from "components/Modal";
import ModalForm from "components/ModalForm";
import Navbar from "components/Navbar";
import NavigationBar from "components/NavigationBar";
import Head from "next/head"

export default function Contact() {
    return (
        <div>
            <Head>
                <title>Contact us</title>
            </Head>
            <NavigationBar />
            <ContactForm />
            <Modal>
                <ModalForm />
            </Modal>
            <Footer />
        </div>
    )
}