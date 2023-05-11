import BlogArticle from "components/BlogArticle"
import Footer from "components/Footer"
import Navbar from "components/Navbar"
import Image from "next/image"
import GridLayout from "react-grid-layout"

interface Props {
    children: JSX.Element | JSX.Element[];
}

const layout = [
    { i: "a", x: 0, y: 0, w: 3, h: 2 },
    { i: "b", x: 0, y: 0, w: 1, h: 2 },
    { i: "c", x: 0, y: 0, w: 1, h: 2 },
    // { i: "d", x: 0, y: 0, w: 3, h: 2 },
    // { i: "e", x: 1, y: 0, w: 2, h: 2 },
    // { i: "f", x: 4, y: 0, w: 1, h: 2 }

];

export default function Blog() {
    return (
        <>
            <section className="border-b sticky top-0 lg:static z-50 bg-white">
                <Navbar />
            </section>
            <section className="flex flex-col items-center mt-6 sm:mt-10 mb-4">
                <header className="flex justify-center">
                    <h1 className="font-bold text-center w-11/12 text-xl sm:text-5xl sm:w-11/12 mb-4 sm:mb-8 lg:w-8/12">Get the latest medical practice <span className="text-[#576CBC]">efficiency insights </span>delivered straight to your inbox</h1>
                </header>
                <div className="w-11/12 flex justify-center lg:w-7/12">
                    <form method="POST" className="w-11/12 mt-4 lg:w-11/12 flex justify-center">
                        <div className="w-full  flex items-center h-12 lg:h-20 lg:w-full bg-white border-2 rounded-xl">
                            <input className="w-10/12 pl-4 h-full rounded focus:outline-primary-blue mr-2 " placeholder="Enter email address"></input>
                            <button className="hidden lg:flex items-center justify-center h-4/5 rounded mr-2 text-white w-[280px]" style={{ backgroundColor: "#0B1B50" }}>Subscribe to our newsletter</button>
                            <button className="lg:hidden rounded h-5/6 w-12 flex items-center justify-center" style={{ backgroundColor: "#0B1B50" }}><Image src="/img/arrow.svg" width={30} height={30} alt="arrow" /></button>
                        </div>
                    </form>
                </div>
            </section >
            <section>
                <GridLayout
                    isResizable={false}
                    isDraggable={false}
                    className="layout"
                    layout={layout}
                    cols={12}
                    rowHeight={30}
                    width={1200}
                >
                    <div key="a" className="bg-red-500">a</div>
                    <div key="b" className="bg-primary-blue">b</div>
                    <div key="c" className="bg-green-300">c</div>
                    {/* <div key="d" className="bg-red-500">d</div>
                    <div key="e" className="bg-primary-blue">e</div>
                    <div key="f" className="bg-green-300">f</div> */}
                </GridLayout>
            </section>
            <section>
                <Footer />
            </section >
        </>
    )
}

export async function getServerSideProps() {
    try {
        const response = await fetch(`${process.env.API_URL}/api/posts`)
        const jsonResponse = await response.json()
        return {
            props: {
                data: jsonResponse.data
            }
        }
    }
    catch {
        return {
            props: {
                data: null
            }
        }
    }

}