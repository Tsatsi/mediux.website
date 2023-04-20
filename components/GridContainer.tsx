interface Props {
    children: JSX.Element | JSX.Element[];
  }
  
export default function GridContainer ({ children }: Props){
    return(
        <div className="sm:grid sm:grid-cols-3 sm:w-9/12">{children}</div>
    )
}