import Help from "components/Help"
import Navbar from "../components/Navbar"
import HowItWorks from "components/HowItWorks"
import Subscribe from "components/Subscribe"
import Footer from "components/Footer"
import Features from "components/Features"
import MainHeader from "components/MainHeader"
import RequestButton from "components/RequestButton"
import Image from "next/image"
import JoinButton from "components/JoinButton"
import Slider from "components/Slider"
import Head from "next/head"
import styles from "styles/home.module.css"

const Home = ({ data, CMS_API_URL }: any) => {
  return (
    <>
      <Head>
        <title>Home</title>
      </Head>
      <section className="border-b sticky top-0 lg:static z-50 bg-white">
        <Navbar />
      </section>
      <section className="flex justify-center">
        <MainHeader />
      </section>
      <section className="hidden relative sm:block sm:mt-24" style={{ height: "800px" }}>
        <div className="w-full absolute bottom-0 flex justify-center" style={{ backgroundColor: "#0B1B50", height: "50%" }}>
          <div className="w-9/12 absolute bottom-0 flex justify-center mb-32 bg-white">
            <Image src="/img/laptop.png" width={1080} height={900} alt="phone" />
          </div>
        </div>
      </section>
      <section className="sm:hidden relative" style={{ height: "450px" }}>
        <div className="w-full absolute bottom-0 flex justify-center" style={{ backgroundColor: "#0B1B50", height: "200px" }}>
          <div className="w-7/12 absolute bottom-0 flex justify-center">
            <Image src="/img/phone.png" width={226} height={450} alt="phone" />
          </div>
        </div>
      </section>
      <section id="features" className="flex justify-center">
        <Features />
      </section>
      <section className="flex justify-center mt-10">
        <RequestButton />
      </section>
      <section className="flex justify-center">
        <Help />
      </section>
      <section id="how-it-works" className="flex justify-center">
        <HowItWorks />
      </section>
      <section className="flex flex-col items-center mt-10 lg:mt-28">
        <div className="h-28 mb-3 flex justify-center items-center">
          <h1 className="text-center font-bold text-xl w-11/12 lg:text-4xl lg:w-8/12">Running an <span style={{ color: "#576CBC" }}>efficient & profitable</span> practice starts here</h1>
        </div>
        <JoinButton />
      </section>
      <section className="flex justify-center mt-12 lg:mt-28">
        <Slider APIUrl={CMS_API_URL} data={data} />
      </section>
      <section className="lg:mt-28">
        <Subscribe />
      </section>
      <Footer />
    </>

  )
}


export async function getServerSideProps() {
  try {
    const response = await fetch(`${process.env.CMS_API_URL}/api/blog-posts?populate=*`, {
      method: 'GET'
    })
    const jsonResponse = await response.json()
    return {
      props: {
        data: jsonResponse.data,
        CMS_API_URL: process.env.CMS_API_URL
      }
    }
  }
  catch (error) {
    return {
      props: {
        data: null
      }
    }
  }

}

export default Home;