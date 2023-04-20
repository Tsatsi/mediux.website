
interface Props{
    text:string 
}
export default function Title({text}: Props){
    return(
            <h1 className="font-bold text-2xl sm:text-3xl text-center h-28 flex justify-center items-center">{text}</h1>
    )
}