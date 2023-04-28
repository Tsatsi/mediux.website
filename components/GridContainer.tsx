interface Props {
    children: JSX.Element | JSX.Element[];
}

export default function GridContainer({ children }: Props) {
    return (
        <div className="sm:grid sm:grid-cols-2 lg:w-9/12 lg:grid-cols-3">{children}</div>
    )
}