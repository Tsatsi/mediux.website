import ArrowIcon from "./icons/ArrowIcon";

interface Props {
    text: string;
    color: string;
    textColor: string;
    marginTop?: number;
    marginBottom?: number
}

export default function Button({ text, color, textColor, marginTop, marginBottom }: Props) {
    return (
        <button className="rounded flex justify-between px-2 items-center" style={{ backgroundColor: color, color: textColor, width: "170px", height: "40px", marginTop: `${marginTop}px`, marginBottom: `${marginBottom}px` }}>{text}<ArrowIcon /></button>
    )
}