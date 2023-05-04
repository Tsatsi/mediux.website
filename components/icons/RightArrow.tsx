import { IconProps } from "./IconProps";

export default function (props: IconProps) {
    return (
        <div className="border border-primary-blue rounded-full w-10 h-10 flex justify-center items-center hover:bg-primary-blue">
            <svg className="w-full fill-[#0B1B50] hover:fill-[#FFFFFF]" height={props.height ?? "20"} viewBox="0 0 9 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0 8.91962L5.00429 5.05361L0 1.1876L1.54062 0L8.09646 5.05361L1.54062 10.1072L0 8.91962Z" fill="" />
            </svg>
        </div>

    )
}