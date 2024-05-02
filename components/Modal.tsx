interface Props {
    children: JSX.Element | JSX.Element[]
}
export default function Modal({ children }: Props) {

    return (
        <div id="dialog" className="fixed left-0 top-0 bg-black bg-opacity-50 w-screen h-screen hidden justify-center items-center transition-opacity overflow-scroll p-[24px] z-40">
            {children}
        </div>
    )
}