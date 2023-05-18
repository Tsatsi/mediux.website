import Footer from "components/Footer"
import Navbar from "components/Navbar"
import Image from "next/image"
import styles from "styles/home.module.css"
import Link from "next/link"
import { useState } from "react"
import Head from "next/head"
import NavigationBar from "components/NavigationBar"

interface Props {
    children: React.ReactNode
}


const BlogPreview = ({ data, CMS_API_URL }: any) => {
    return (

        <div className="relative overflow-hidden rounded-xl">
            <Link href={`/blog/${data.attributes.title}?id=${data.id}`}>
                <div className="h-[80%] text-white hidden bg-primary-blue  opacity-0 hover:opacity-100 transition duration-300 scale-y-150 absolute bottom-16 left-0 right-0 lg:block z-10">
                    <div className="mt-14">
                        <h1 className="font-bold ml-3 lg:ml-10 scale-y-75 mt-12 w-9/12 whitespace-pre-wrap">{data.attributes.title}</h1>
                        <p className="whitespace-pre-wrap text-grey w-9/12 ml-3 lg:ml-10 scale-y-75">{data.attributes.summary.substring(0, 199)}...</p>
                        <h1 className="ml-3 scale-y-75 lg:ml-10">Read more</h1>
                        <div className="flex">
                            <h1 className="text-grey ml-3 scale-y-75 lg:ml-10">{data.attributes.date}</h1><h1 className="text-grey ml-10 scale-y-75">By {data.attributes.author}</h1>
                        </div>
                    </div>
                </div>
                <img className="w-[200px] h-[200px]" src={`${data.attributes.image.data.attributes.url}`} style={{ width: '100%', height: '100%' }} alt=" blog-preview" />
                <div className="absolute bg-white bottom-0 py-6 w-8/12">
                    <h1 className="font-bold text-primary-blue text-2xl">{data.attributes.title}</h1>
                    <span>{data.attributes.date}</span>
                    <span className="ml-5">By {data.attributes.author}</span>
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

export default function Blog({ data, CMS_API_URL }: any) {
    const [email, setEmail] = useState("")
    const [isSubscribed, setIsSubscribed] = useState(false)
    const [emailMessage, setEmailMessage] = useState("")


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
            <Head>
                <title>Insights</title>
            </Head>
            <section className="border-b sticky top-0 lg:static z-50 bg-white">
                <NavigationBar />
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
            <section className="">
                <div className="sm:grid grid-cols-2 flex flex-col items-center lg:hidden">
                    {data && data.map((data: any, index: number) => {
                        return (
                            <div key={index} className="w-11/12 mt-6">
                                <Link href={`/blog/${data.attributes.title}?id=${data.id}`}>
                                    <img src={`${data.attributes.image.data.attributes.url}`} className="h-[350px] w-[400px] rounded-xl lg:w-[450px] lg:h-[400px] " />
                                    <h1 className="font-bold text-primary-blue mt-2 mb-4">{data.attributes.title}</h1>
                                    <span className="text-grey">{data.attributes.date}</span>
                                    <span className="text-grey ml-10">By {data.attributes.author}</span>
                                </Link>
                            </div>
                        )
                    })}
                </div>
                <div className="hidden lg:block">
                    <div className={styles.container}>
                        <GridLayout>
                            {data && data.map((data: any, index: number) => {
                                return (
                                    <BlogPreview key={index} data={data} APIUrl={CMS_API_URL} />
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
        const response = await fetch(`${process.env.CMS_API_URL}/api/blog-posts?populate=*`, {
            'method': 'GET'
        })
        const jsonResponse = await response.json()
        return {
            props: {
                data: jsonResponse.data,
                CMS_API_URL: process.env.CMS_API_URL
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