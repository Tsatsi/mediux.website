import BlogArticle from "components/BlogArticle"
import Footer from "components/Footer"
import Navbar from "components/Navbar"
import Image from "next/image"

export default function Insights() {
    return (
        <>
            <section className="border-b sticky top-0 lg:static z-50 bg-white">
                <Navbar />
            </section>
            <section className="flex flex-col items-center sm:mt-10 mt-6 mb-4">
                <header className="flex justify-center">
                    <h1 className="font-bold text-center w-11/12 text-xl sm:text-5xl sm:w-8/12 mb-4 sm:mb-8">Get the latest medical practice <span className="text-[#576CBC]">efficiency insights </span>delivered straight to your inbox</h1>
                </header>
                <div className="w-11/12 lg:relative lg:w-6/12">
                    <form method="POST">
                        <input placeholder="Enter your email address" className="border rounded-xl w-full pl-3 focus:outline-blue-500" style={{ height: "55px" }}></input>
                        <button type="submit" className="absolute right-0 bottom-0 mb-2 mr-2 hidden lg:block"><Image src="/img/blue-arrow.svg" width={40} height={40} alt="button" /></button>
                        <button type="submit" className="absolute right-0 bottom-0 mb-2 mr-2 text-white rounded hidden lg:block px-2" style={{ backgroundColor: "#0B1B50", width: "220px", height: "40px" }}>Subscribe to our newsletter</button>
                        <div className="flex justify-center mt-2 lg:hidden">
                            <button type="submit" className="bottom-0 mb-2 mr-2 text-white rounded px-2" style={{ backgroundColor: "#0B1B50", width: "220px", height: "40px" }}>Subscribe to our newsletter</button>
                        </div>
                    </form>
                </div>
            </section >
            {/* <section className="flex justify-center sm:mt-14 sm:mb-14 mt-4 mb-10">
                <BlogArticle />
            </section> */}
            <section>
                <Footer />
            </section >
        </>
    )
}