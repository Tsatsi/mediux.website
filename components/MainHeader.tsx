import RequestButton from "./RequestButton";

export default function dMainHeader() {

    return (
        <div className="flex justify-center">
            <header className="grid grid-cols-2 w-[1240px] h-[508px] items-center">
                <div className="bg-yellow-400">
                    <h1 className="text-[40px] text-[#19314E]">Medical practice management software that drives <span className="text-[#437C9D]">efficient</span></h1>
                    <h1 className="text-[40px] text-[#437C9D]"> and profitable practices</h1>
                    <h1 className="text-[#8597AC] my-[39px] ">Manage your practice efficiently with software designed to improve the experience of medical professionals</h1>
                    <div>
                        <button className="hover:bg-[#437C9D] hover:text-white w-[128px] h-[44px] border-[#19314E] hover:border-none rounded-full border text-[14px] mr-[13px]">Get started</button>
                        <button className="hover:bg-[#437C9D] hover:text-white w-[128px] h-[44px] border-[#19314E] hover:border-none rounded-full border text-[14px]">Talk to sales</button>
                    </div>
                </div>
                <div className="bg-red-300">
                </div>
            </header>
        </div>
    )
}
