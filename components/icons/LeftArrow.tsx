import { IconProps } from "./IconProps"
export default function LeftArrow(props: IconProps) {
    return (
        <div className="border border-primary-blue rounded-full w-10 h-10 flex justify-center items-center hover:bg-primary-blue">
            <svg className="fill-[#0B1B50] hover:fill-[#FFFFFF]" width="40" height={props.height ?? "20"} viewBox="0 0 9 11" xmlns="http://www.w3.org/2000/svg">
                <path d="M8.30127 1.21762L3.1704 5.18134L8.30127 9.14506L6.72168 10.3627L7.62939e-06 5.18134L6.72168 5.72205e-06L8.30127 1.21762Z" />
            </svg >

        </div >
    )
}