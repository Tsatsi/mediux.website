import Link from "next/link"
import features from "data/features.json"
import GetStartedButton from "./GetStartedButton";

interface Data {
    icon: JSX.Element;
    title: string;
    description: string
}

export default function Features() {
    return (
        <div className="flex justify-center">
            <div className="flex justify-center">
                <div className="xl:w-[1064px] flex justify-between w-11/12">
                    <div className="mt-[10px]">
                        <h1 className="text-[36px] font-semibold">MediUX</h1>
                        <h1 className="text-[36px] font-semibold">features</h1>
                        <br className="" />
                        <p className="w-[277px] my-[30px]">Are you keeping track of your clinic or medical practice successfully? </p>
                        <GetStartedButton className="bg-[#437C9D] text-white hover:bg-[#437C9D] hover:text-white" />
                    </div>
                    <div>
                        {
                            features.map((feature, index) => (
                                <div key={index} className="w-11/12 flex items-center h-[100px] border-b py-[20xp]">
                                    <img src={feature.image} alt="feature" />
                                    <div className="ml-[20px]">
                                        <h1 className="font-semibold">{feature.title}</h1>
                                        <p className="xl:w-[475px] text-[12px]">{feature.description}</p>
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