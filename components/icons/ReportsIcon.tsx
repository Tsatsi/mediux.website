import { IconProps } from "./IconProps"

export default function ReportIcon(props: IconProps) {
    return (
        <svg width={props.width ?? "64"} height={props.height ?? "64"} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="64" height="64" rx="16.8463" fill="#FF7CAF" fill-opacity="0.24" />
            <path d="M14 12.5C14 11.6716 14.6716 11 15.5 11C16.3284 11 17 11.6716 17 12.5V44H48.5C49.3284 44 50 44.6716 50 45.5C50 46.3284 49.3284 47 48.5 47H15.5C14.6716 47 14 46.3284 14 45.5V12.5Z" fill="#ED70B9" />
            <path d="M47 18.5C47 17.9318 46.679 17.4124 46.1709 17.1584C45.6627 16.9043 45.0546 16.9591 44.6 17.3L33.3994 25.7005L25.7606 21.2071C25.3225 20.9494 24.7838 20.9311 24.3292 21.1584L19 23.823V42H47L47 18.5Z" fill="#ED70B9" />
        </svg>

    )
}