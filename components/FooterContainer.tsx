interface Props {
    children: JSX.Element | JSX.Element[];
  }
  
export default function FooterContainer ({ children }: Props){
    return(
        <div className="my-0 mx-auto"style={{width: "1280px"}}>{children}</div>
    )
}