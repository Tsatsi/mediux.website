import Benefits from "components/Benefits"
import Navbar from "../components/Navbar"
import HowItWorks from "components/HowItWorks"
import Footer from "components/Footer"
import Features from "components/Features"
import MainHeader from "components/MainHeader"
import RequestButton from "components/RequestButton"
import Image from "next/image"
import JoinButton from "components/JoinButton"
import Slider from "components/Slider"
import Head from "next/head"
import Link from "next/link"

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
      <section className="flex flex-col items-center justify-end relative h-[1400px]">
        <Image className="absolute top-0" src="/img/macbook-pro.png" width={1064} height={800} alt="macbook" />
        <div className="w-[1240px] h-[1300px] rounded-xl flex justify-center" style={{ background: "linear-gradient(225deg, #4E7C96 0%, #19314E 100%)" }}>
          <div className="absolute bottom-[100px] text-white">
            <Features />
          </div>
        </div>
      </section >
      <Benefits />
      <HowItWorks />
      <section className="h-[398px] flex justify-center items-center">
        <div className="w-[1240px] flex justify-center">
          <div className="flex flex-col items-center text-center">
            <h1 className="text-[40px] text-[#19314E] w-[646px] font-bold">Running an <span className="text-[#437C9D]">efficient &</span></h1>
            <h1 className="text-[40px] text-[#19314E] w-[646px] font-bold"><span className="text-[#437C9D]">profitable</span> practice starts here</h1>
            <Link href="/" ><h1 className="hover:bg-[#437C9D] hover:text-white w-[128px] h-[44px] border-[#19314E] hover:border-none rounded-full border text-[14px] mr-[13px] flex items-center justify-center mt-[44px]">Get in touch</h1></Link>
          </div>
        </div>
      </section >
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