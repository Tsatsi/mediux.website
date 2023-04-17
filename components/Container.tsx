interface Props {
    children: JSX.Element | JSX.Element[];
  }
  
export default function Container ({ children }: Props){
    return(
        <div className="h-36 sm:h-20 my-0 mx-auto"style={{width: "1280px"}}>{children}</div>
    )
}