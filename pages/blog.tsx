import Navbar from "components/Navbar";
import Subscribe from "components/Subscribe";
import Footer from "components/Footer";
import Article from "components/Article";

export default function Blog() {
    return (
        <>
            <section>
                <Navbar />
            </section>
            <section className="flex justify-center">
                <Article />
            </section>
            <section>
                <Subscribe />
            </section>
            <section id="number">
                <Footer />
            </section>
        </>
    )
}