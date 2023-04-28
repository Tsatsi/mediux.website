import { IconProps } from "./IconProps"

export default function PerformanceIcon(props: IconProps) {
    return (
        <svg width={props.width ?? "48"} height={props.height ?? "48"} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M18 10.46C18 7.97474 20.0147 5.96002 22.5 5.96002H25.5C27.9853 5.96002 30 7.97474 30 10.46V42H29.5C29.3247 42 29.1564 41.9699 29 41.9147C28.8436 41.9699 28.6753 42 28.5 42H19.5C19.3247 42 19.1564 41.9699 19 41.9147C18.8436 41.9699 18.6753 42 18.5 42H18V10.46Z" fill="#0B1B50" />
            <path d="M15 20H10.5C8.01472 20 6 22.0147 6 24.5V40.5C6 41.3284 6.67157 42 7.5 42H15V20Z" fill="#0B1B50" />
            <path d="M33 42H40.5C41.3284 42 42 41.3284 42 40.5V18.5C42 16.0147 39.9853 14 37.5 14H33V42Z" fill="#0B1B50" />
        </svg>


    )
}