import Image from "next/image"
import Link from "next/link"

export default function Question() {
    return (
        <div style={{ backgroundImage: `url("/img/blue-background-color.png")`, backgroundSize: "cover" }}>
            <div className="sm:flex sm:justify-center">
                <div className="sm:flex sm:justify-between sm:w-9/12 ">
                    <div className="ml-5">
                        <h1 className="text-white sm:text-4xl sm:w-6/12 font-bold w-6/12 pt-10">Have a question? Our team is happy to assist you</h1>
                        <Link href="/contact-us">
                            <h1 className="bg-white rounded my-8 flex items-center justify-center" style={{ width: "169px", height: "50px" }}>Contact Us</h1>
                        </Link>
                    </div>
                    <div className="flex justify-center sm:w-9/12">
                        <div className="flex flex-col font-bold pt-10">
                            <div className="bg-white rounded-xl" style={{ width: "330px", height: "179px" }}>
                                <div className="flex ml-5 pt-5">
                                    <Image src="/img/users-icon.svg" width={200} height={73} alt="user-icons" />
                                </div>
                                <h1 className="font-bold mt-1 ml-5">Contact us for support</h1>
                                <h1 className="ml-5 mt-1 font-normal">Contact</h1>
                            </div>
                            <div className="flex flex-col items-center sm:items-start">
                                <div className="bg-white mt-8 flex justify-center" style={{ width: "230px", height: "74px" }}>
                                    <div className="flex">
                                        <Image src="/img/stars-icon.svg" width={200} height={73} alt="rate-stars" />
                                    </div>
                                </div>
                                <div className="bg-white rounded-xl mt-8 flex flex-col justify-center mb-10" style={{ width: "255px", height: "146px" }}>
                                    <div className="flex justify-center">
                                        <Image src="/img/emoji-icons.svg" width={200} height={73} alt="emoji-icons" />
                                    </div>
                                    <h1 className="text-center">5k+ Happy customers</h1>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}