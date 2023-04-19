import {useState} from "react"
export default function ContactForm(){
    const [name, setName] = useState("")
    const [phoneNumber, setPhoneNumber] = useState("")
    const [message, setMessage] = useState("")
    return(
        <div>
            <div className="flex flex-col items-center">
                <h1 className="font-bold text-2xl w-full sm:text-3xl flex items-center justify-center"style={{height:"87px", backgroundColor:"#F0F3FE"}}>Contact Us</h1>
                <div className="mt-16 border rounded-xl w-11/12 flex items-center justify-center sm:w-9/12">
                    <div className="w-11/12 p-4">
                        <h1 className="mb-5  text-3xl font-semibold sm:pt-5">Want us to contact you?</h1>
                        <form className="flex flex-col" method="POST" onSubmit={()=>{}}> 
                            <input value={name} placeholder="First name"onChange={(e)=>setName(e.target.value)} className="border rounded-xl mt-5 pl-2" style={{height:"55px"}}></input>
                            <input value={phoneNumber} placeholder="Phone number"onChange={(e)=>setPhoneNumber(e.target.value)} className="border rounded-xl mt-5 pl-2" style={{height:"55px"}}></input>
                            <textarea value={message} placeholder="Message"onChange={(e)=>setMessage(e.target.value)} className="border rounded-xl mt-5 p-2" style={{height:"150px"}}></textarea>
                            <button type="submit" className="mt-4 rounded text-white mb-10" style={{width:"136px", height:"43px", backgroundColor:"#0B1B50"}}>Submit now</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}