import { IconProps } from "./IconProps"

export default function BluetickIcon(props: IconProps) {
    return (
        <svg width={props.width ?? "50"} height={props.height ?? "50"} viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="25" cy="25" r="25" fill="#0B1B50" />
            <path d="M35.6668 17L21.0002 31.6667L14.3335 25" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
        </svg>

    )
}