import ContactForm from "components/ContactForm";
import Footer from "components/Footer";
import Navbar from "components/Navbar";

export default function Contact(){
    return(
        <div>
            <section>
                <Navbar/>
            </section>
            <section>
                <ContactForm/>
            </section>  
            <section>
                <Footer/>
            </section>
        </div>
    )
}