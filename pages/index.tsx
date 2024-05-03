import Benefits from "components/Benefits"
import Navbar from "../components/Navbar"
import HowItWorks from "components/HowItWorks"
import Features from "components/Features"
import MainHeader from "components/MainHeader"
import Image from "next/image"
import Head from "next/head"
import Link from "next/link"
import Footer2 from "components/Footer2"
import Accordion from "components/Accordion"
import benefits from "data/benefits.json"
import features from "data/features.json"
import Modal from "components/Modal"
import GetStartedButton from "components/GetStartedButton"
import ModalForm from "components/ModalForm"
import SuccessMessage from "components/SuccessMessage"

const Home = () => {
  return (
    <>
      <Head>
        <title>Home</title>
      </Head>
      <Navbar />
      <section className="flex justify-center">
        <MainHeader />
      </section>
      <div id="features">
      </div>
      <section className="hidden md:flex flex-col items-center justify-end relative h-[1400px]">
        <Image className="absolute top-0 w-[1064px] hidden lg:block" src="/img/macbook-pro.png" width={500} height={500} alt="macbook" />
        <Image className="absolute top-0 w-[800px] hidden md:block lg:hidden" src="/img/ipad.png" width={500} height={500} alt="macbook" />
        <div className="w-full lg:w-[1240px] md:h-[1300px] rounded-xl flex justify-center" style={{ background: "linear-gradient(225deg, #4E7C96 0%, #19314E 100%)" }}>
          <div className="hidden md:block absolute bottom-[100px] text-white">
            <Features />
          </div>
        </div>
      </section >
      <section className="md:hidden flex flex-col items-center relative h-[1580px]">
        <div className="w-full h-[1400px] absolute bottom-0" style={{ background: "linear-gradient(225deg, #4E7C96 0%, #19314E 100%)" }}>
        </div>
        <div className="w-11/12 flex flex-col items-center z-10 text-white">
          <Image src="/img/iphone.png" className="w-[250px]" width={120} height={120} alt="logo" />
          <h1 className="text-[24px] font-semibold mt-12">MediUX features</h1>
          <p className="text-center w-[296px] my-4">Are you keeping track of your medical practice successfully? </p>
          {
            features.map((feature, index) => (
              <div key={index} className="flex items-center py-[20xp] mt-[18px] rounded-xl p-[12px]" style={{ backgroundColor: "rgba(249, 250, 251, 0.10)" }}>
                <img src={feature.image} alt="feature" />
                <div className="ml-[20px]">
                  <h1 className="font-semibold mb-[12px]">{feature.title}</h1>
                  <p className=" text-[12px]">{feature.description}</p>
                </div>
              </div>
            ))
          }
        </div>
      </section>
      <Benefits />
      <div className="flex justify-center md:hidden">
        <div className="w-11/12 my-[40px]">
          <div className="text-center mb-8">
            <h1 className="text-[24px] md:text-[40px] text-[#19314E] md:w-[646px] font-bold">You can benefit from <span className="text-[#437C9D]">implementing MediUX</span></h1>
            <h1 className="text-[24px] md:text-[40px] text-[#19314E] md:w-[646px] font-bold">in your medical practice in many ways</h1>
          </div>
          {
            benefits.map((benefit: any, index: number) => {
              return (
                <Accordion key={index} title={benefit.title} description={benefit.description} />
              )
            })
          }
        </div>
      </div>
      <Modal>
        <ModalForm />
      </Modal>
      <HowItWorks />
      <section className="h-[398px] flex justify-center items-center">
        <div className="w-11/12 lg:w-[1240px] flex justify-center">
          <div className="flex flex-col items-center text-center">
            <h1 className="text-[28px] md:text-[40px] text-[#19314E] md:w-[646px] font-semibold">Running an <span className="text-[#437C9D]">efficient &</span></h1>
            <h1 className="text-[28px] md:text-[40px] text-[#19314E] md:w-[646px] font-semibold mb-[44px]"><span className="text-[#437C9D]">profitable</span> practice starts here</h1>
            <GetStartedButton className="bg-[#437C9D] text-white hover:bg-[#437C9D] hover:text-white" />
          </div>
        </div>
      </section >

      <Footer2 />
    </>

  )
}

export default Home;