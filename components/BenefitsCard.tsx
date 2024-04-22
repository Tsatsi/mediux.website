interface Props {
    itemNumber: string,
    title: string,
    description: string
}

export default function BenefitsCard({ itemNumber, title, description }: Props) {
    return (
        <div className="w-[698px] mb-[12px] text-[#EBEEF2] flex">
            <div className="mr-[24px] p-[24px] w-[277px] bg-[#AEBED0] rounded-xl flex cursor-pointer">
                <h1 className="text-[30px] font-semibold mr-[10px]">{itemNumber}</h1>
                <p>{title}</p>
            </div>
            <p className="w-[385px]">{description}</p>
        </div>
    )
}