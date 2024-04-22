import UserIcon from "./icons/UserIcon";

interface Props {
    icon: JSX.Element,
    title: string,
    description: string
}

export default function DisplayCard({ icon, title, description }: Props) {
    return (
        <div className="w-[222px] rounded-lg border p-[24px] bg-white">
            {icon}
            <h1 className="text-[#19314E] font-semibold my-[12px] ">{title}</h1>
            <p className="text-[#8597AC]">{description}</p>
        </div>
    )
}