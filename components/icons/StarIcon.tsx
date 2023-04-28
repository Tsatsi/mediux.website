import { IconProps } from "./IconProps"

export default function StarIcon(props: IconProps) {
    return (
        <svg width={props.width ?? "64"} height={props.height ?? "64"} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="64" height="64" rx="16.8463" fill="#E4F7FA" />
            <path d="M25.2872 24.4158L30.6543 13.5192C31.2041 12.4029 32.7957 12.4029 33.3456 13.5192L38.7127 24.4158L50.7345 26.153C51.9656 26.3309 52.4577 27.8438 51.5668 28.7119L42.8717 37.1842L44.9244 49.1557C45.1346 50.3816 43.8473 51.316 42.7469 50.7363L31.9999 45.0755L21.253 50.7363C20.152 51.3163 18.8644 50.3807 19.0757 49.1545L21.1385 37.1842L12.4337 28.7125C11.542 27.8447 12.0338 26.331 13.2654 26.153L25.2872 24.4158Z" fill="#19D2CC" />
        </svg>

    )
}