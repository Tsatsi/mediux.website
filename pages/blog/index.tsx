import BlogArticle from "components/BlogArticle"
import Footer from "components/Footer"
import Navbar from "components/Navbar"
import Image from "next/image"
import styles from "styles/Home.module.css"

interface Props {
    children: React.ReactNode
}

const BlogPreview = () => {
    return (
        <div className="relative">
            <Image src="/img/lab.png" alt="blog-preview"
                width={500}
                height={500}
                sizes="100vw"
                style={{
                    width: '100%',
                    height: 'auto',
                }}
            />
            <h1 className="font-bold bg-white absolute bottom-0 w-9/12 h-12">The More Important the Work, the More Important the Rest</h1>
            <span className="absolute mt-2">8 June 2020</span>
            <span className="absolute mt-2 ml-32">By Nketsi</span>
        </div>
    )
}

const GridLayout = ({ children }: Props) => {
    return (
        <div className={styles.gridbox}>
            {children}
        </div>
    )

}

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
            <section className={styles.container}>
                <GridLayout>
                    <BlogPreview />
                    <BlogPreview />
                    <BlogPreview />
                </GridLayout>
                <GridLayout>
                    <BlogPreview />
                    <BlogPreview />
                    <BlogPreview />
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