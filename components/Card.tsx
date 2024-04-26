import Icon from "./icons/Icon";
import BulbIcon from "./icons/BulbIcon";
import AvatorIcon from "./icons/AvatorIcon";
import NetworkIcon from "./icons/NetworkIcon";


interface Props {
    title: string;
    text: string;
    icon: string;
}

const DisplayIcon = ({ icon }: { icon: string }) => {
    switch (icon) {
        case Icon.User:
            return <BulbIcon />
        case Icon.Avator:
            return <AvatorIcon />
        case Icon.Network:
            return <NetworkIcon />
        default:
            return <>{icon}</>;
    }
}

export default function Card({ title, text, icon }: Props) {
    return (
        <div className="flex items-center md:block lg:w-[309px] md:h-[288px] py-[12px] px-[20px] md:p-[24px] bg-white rounded-lg mt-4 md:mt-0">
            <div className="mr-[19px] md:mr-0">
                <DisplayIcon icon={icon} />
            </div>
            <div>
                <h1 className="font-semibold text-[#19314E] my-[12px] w-[251px]">{title}</h1>
                <p className="text-[#8597AC]">{text}</p>
            </div>
        </div >
    )
}