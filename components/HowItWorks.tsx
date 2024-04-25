import SearchIcon from "./icons/SearchIcon";
import DisplayCard from "./DisplayCard";
import UserIcon from "./icons/UserIcon";
import PenIcon from "./icons/PenIcon";
import BulbIcon from "./icons/BulbIcon";
import PhoneIcon from "./icons/PhoneIcon";
import AvatorIcon from "./icons/AvatorIcon";

export default function HowItWorks() {
    return (
        <div id="how-it-works" className="bg-[#19314E] flex justify-center py-[25px] md:py-0">
            <div className="w-10/12 md:w-11/2 md:w-[1240px] md:h-[790px] flex flex-col justify-center  items-center">
                <h1 className="text-[28px] font-semibold text-[#F9FAFB] md:mb-[50px]">How it works</h1>
                <div className="md:grid grid-cols-3 gap-[16px]">
                    <DisplayCard icon={<PenIcon />} className="h-[244px] mt-[20px]" title="Sign up your medical practice" description="Easily signup your medical practice and start using the software in minutes." />
                    <DisplayCard icon={<UserIcon />} className="my-4 md:my-0" title="Get Allocated a Dedicated consultant" description="Get a consultant that will work closely on your account to help you through the onboarding process." />
                    <DisplayCard icon={<SearchIcon />} className="h-[266px] md:mt-[20px]" title="Get a free practice analysis" description="Get a free practice analysis to help you understand how to get the best out of the platform." />
                    <DisplayCard icon={<BulbIcon />} className="my-4 md:my-0 h-[222px]" title="Onboarding" description="Get you and your staff easily onboarded on the platform." />
                    <DisplayCard icon={<PhoneIcon />} className="" title="Free support & consultation" description="Get free support and consultation from our team of experts." />
                    <DisplayCard icon={<AvatorIcon />} className="mt-4 md:my-0 h-[200px]" title="Free training for staff" description="Get free training for your staff on how to use the platform." />
                </div>
            </div>
        </div>
    )
}