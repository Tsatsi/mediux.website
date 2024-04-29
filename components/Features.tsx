import Link from "next/link"
import features from "data/features.json"

interface Data {
    icon: JSX.Element;
    title: string;
    description: string
}

export default function Features() {
    return (
        <div id="features" className="flex justify-center">
            <div className="flex justify-center">
                <div className="lg:w-[1064px] flex justify-between">
                    <div className="mt-[10px]">
                        <h1 className="text-[36px] font-semibold">MediUX</h1>
                        <h1 className="text-[36px] font-semibold">features</h1>
                        <br className="" />
                        <p className="w-[277px] my-[30px]">Are you keeping track of your medical practice successfully? </p>
                        <Link href="/contact-us" ><h1 className="bg-[#437C9D] text-white hover:bg-[#437C9D] hover:text-white w-[128px] h-[44px] hover:border-none rounded-full text-[14px] mr-[13px] flex items-center justify-center">Get started</h1></Link>
                    </div>
                    <div>
                        {
                            features.map((feature, index) => (
                                <div key={index} className="flex items-center h-[100px] border-b py-[20xp]">
                                    <img src={feature.image} alt="feature" />
                                    <div className="ml-[20px]">
                                        <h1 className="font-semibold">{feature.title}</h1>
                                        <p className="w-[475px] text-[12px]">{feature.description}</p>
                                    </div>
                                </div>
                            ))
                        }
                    </div>
                </div>
            </div>
        </div>
    )
}