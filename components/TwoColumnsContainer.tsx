interface Props {
    children: JSX.Element | JSX.Element[];
}

export default function TwoColumnsContainer({ children }: Props) {
    return (
        <div className="sm:grid sm:grid-cols-2 lg:w-9/12">{children}</div>
    )
}