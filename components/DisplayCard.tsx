import { twMerge } from 'tailwind-merge'

interface Props {
    icon: JSX.Element,
    title: string,
    description: string,
    className?: any
}

export default function DisplayCard({ icon, title, description, className }: Props) {
    return (
        <div className={twMerge("md:w-[222px] rounded-lg border p-[16px] md:p-[24px] bg-white", className)}>
            <div className="mr-[19px] md:mr-0">
                {icon}
            </div>
            <div>
                <h1 className="text-[#19314E] font-semibold my-[12px] ">{title}</h1>
                <p className="text-[#8597AC]">{description}</p>
            </div>
        </div>
    )
}