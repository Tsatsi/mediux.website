import Footer from "components/Footer"
import Navbar from "components/Navbar"
import Image from "next/image"
import styles from "styles/Home.module.css"
import insights from "data/insights.json"
import Link from "next/link"
import { useState } from "react"

interface Props {
    children: React.ReactNode
}


const BlogPreview = (blogData: any) => {
    return (

        <div className="relative overflow-hidden rounded-xl">
            <Link href={`/blog/${blogData.blogData.attributes.title}?id=${blogData.blogData.id}`}>
                <div className="h-[78%] text-white hidden bg-primary-blue  opacity-0 hover:opacity-100 transition duration-300 scale-y-150 absolute bottom-16 left-0 right-0 lg:block z-10">
                    <div>
                        <h1 className="font-bold ml-3 lg:ml-10 scale-y-75 mt-12 w-9/12 whitespace-pre-wrap">{blogData.blogData.attributes.title}</h1>
                        <p className="whitespace-pre-wrap text-grey w-9/12 ml-3 lg:ml-10 scale-y-75">{blogData.blogData.attributes.descriptionSummary.substring(0, 199)}...</p>
                        <h1 className="ml-3 scale-y-75 lg:ml-10">Read more</h1>
                        <div className="flex">
                            <h1 className="text-grey ml-3 scale-y-75 lg:ml-10">{blogData.blogData.attributes.date}</h1><h1 className="text-grey ml-10 scale-y-75">By{blogData.blogData.attributes.author}</h1>
                        </div>
                    </div>
                </div>
                <img className="w-[200px] h-[200px]" src={`http://127.0.0.1:1337${blogData.blogData.attributes.image.data.attributes.url}`} style={{ width: '100%', height: '100%' }} alt=" blog-preview" />
                <div className="absolute bg-white bottom-0 py-6 w-8/12">
                    <h1 className="font-bold text-primary-blue text-2xl">{blogData.blogData.attributes.title}</h1>
                    <span>{blogData.blogData.attributes.date}</span>
                    <span className="ml-5">By {blogData.blogData.attributes.author}</span>
                </div>
            </Link>
        </div >
    )
}

const GridLayout = ({ children }: Props) => {
    return (
        <div className={styles.gridbox}>
            {children}
        </div>
    )

}

export default function Blog(data: any) {
    const [email, setEmail] = useState("")
    const [isSubscribed, setIsSubscribed] = useState(false)
    const [emailMessage, setEmailMessage] = useState("")
    const blogData = data.data


    function validateEmail() {
        const regex = /^(([^<>()[\]\.,;:\s@\"]+(\.[^<>()[\]\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\.,;:\s@\"]+\.)+[^<>()[\]\.,;:\s@\"]{2,})$/i;
        let isValid = true;
        if (email.length <= 0) {
            isValid = false;
            setEmailMessage("*Please enter your email address")
        }
        else if (email.length > 0 && !regex.test(email)) {
            isValid = false;
            setEmailMessage("*Please enter a valid email address")
        }
        else {
            setEmailMessage("")
        }
        return isValid;
    }
    function handleSubmit(e: any) {
        let isValid = validateEmail()
        e.preventDefault()
        if (isValid) {
            const data = { email }
            fetch('/api/subscribe', {
                method: "POST",
                body: JSON.stringify(data)
            }).then((res) => {
                if (res.status === 200) {
                    setEmail("")
                    setIsSubscribed(true)
                    setEmailMessage("Thank you for subscribing to our newsletter")
                }
            })
        }
    }
    return (
        <>
            <section className="border-b sticky top-0 lg:static z-50 bg-white">
                <Navbar />
            </section>
            <section className="flex flex-col items-center mt-6 sm:mt-10 mb-4">
                <header className="flex justify-center">
                    <h1 className="font-bold text-center w-11/12 text-xl sm:text-5xl sm:w-11/12 mb-4 sm:mb-8 lg:w-8/12">Get the latest medical practice <span className="text-[#576CBC]">efficiency insights </span>delivered straight to your inbox</h1>
                </header>
                <div className="w-11/12 flex flex-col items-center lg:block lg:w-7/12">
                    <form method="POST" onSubmit={handleSubmit} className="w-11/12 mt-4 lg:w-11/12 flex justify-center">
                        <div className="w-full  flex items-center h-12 lg:h-16 lg:w-full bg-white border-2 rounded-xl">
                            <input value={email} onChange={(e) => { setEmail(e.target.value) }} className="w-10/12 pl-4 h-full rounded mr-2 outline-primary-blue" placeholder="Enter email address"></input>
                            <button type="submit" className="hidden lg:flex items-center justify-center h-4/5 rounded mr-2 text-white w-[280px] bg-primary-blue">{isSubscribed ? "Subscribed" : "Subscribe to our newsletter"}</button>
                            <button type="submit" className="lg:hidden rounded h-5/6 w-12 flex items-center justify-center" style={{ backgroundColor: "#0B1B50" }}><Image src="/img/arrow.svg" width={30} height={30} alt="arrow" /></button>
                        </div>
                    </form>
                    <h1 className="lg:hidden text-red-500 text-center mt-4">{emailMessage}</h1>
                </div>
            </section >
            <section >
                <div className="sm:grid grid-cols-2 lg:hidden flex flex-col items-center">
                    {blogData && blogData.map((blogData: any, index: number) => {
                        return (
                            <div key={index} className="w-11/12 mt-6">
                                <Link href={`/blog/${blogData.attributes.title}?id=${blogData.id}`}>
                                    <img src={`http://127.0.0.1:1337${blogData.attributes.image.data.attributes.url}`} className="h-[350px] w-[400px] rounded-xl lg:w-[450px] lg:h-[400px] " />
                                    <h1 className="font-bold text-primary-blue mt-2 mb-4">{blogData.attributes.title}</h1>
                                    <span className="text-grey">{blogData.attributes.date}</span>
                                    <span className="text-grey ml-10">{blogData.attributes.author}</span>
                                </Link>
                            </div>
                        )
                    })}
                </div>
                <div className="hidden lg:block">
                    <div className={styles.container}>
                        <GridLayout>
                            {blogData && blogData.map((blogData: any, index: number) => {
                                return (
                                    <BlogPreview key={index} blogData={blogData} />
                                )
                            })}
                        </GridLayout>
                    </div>
                </div>
            </section>
            <section>
                <Footer />
            </section >
        </>
    )
}

export async function getServerSideProps() {
    try {
        const response = await fetch(`${process.env.API_URL}/api/posts?populate=*`)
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