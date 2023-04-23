interface Props{
    text:string;
    color:string;
    textColor:string;
    marginTop?:number;
    marginBottom?:number
}

export default function Button( {text , color, textColor, marginTop, marginBottom }: Props){
    return(
        <button className="rounded " style={{backgroundColor:color, color:textColor, width:"150px", height:"40px",marginTop: `${marginTop}px`, marginBottom: `${marginBottom}px`}}>{text}</button>
    )
}