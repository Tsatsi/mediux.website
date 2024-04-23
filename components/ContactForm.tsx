import { useState } from "react"

interface Errors {
    name: boolean,
    phoneNumber: boolean,
    message: boolean
}

export default function ContactForm() {
    const [name, setName] = useState("")
    const [phoneNumber, setPhoneNumber] = useState("")
    const [message, setMessage] = useState("")
    const [sent, setSent] = useState(false)
    const [email, setEmail] = useState("")

    const validateFomInputs = () => {
        let errors = {} as Errors;
        let isValid = true;
        if (name.length <= 0) {
            isValid = false;
            errors.name = true;
        }
        else if (phoneNumber.length <= 0) {
            isValid = false;
            errors.phoneNumber = true
        }
        else if (message.length <= 0) {
            isValid = false;
            errors.message = true;
        }
        return isValid
    }
    function handleSubmit(e: any) {
        e.preventDefault();
        const isValid = validateFomInputs();
        if (isValid) {
            const data = {
                name: name,
                phoneNumber: phoneNumber,
                message: message
            }
            fetch('/api/contact', {
                method: "POST",
                body: JSON.stringify(data)
            }).then((res) => {
                if (res.status === 200) {
                    console.log('here')
                    setSent(true);
                    setName("");
                    setPhoneNumber("");
                    setMessage("");
                }
            })

        }
    }
    return (
        <div>
            <div className="flex justify-center mt-[40px] mb-[80px]">
                <div className="lg:w-[1240px] w-11/12 md:flex md:justify-between">
                    <div className="mt-[50px]">
                        <h1 className="text-[40px] text-[#19314E] font-semibold mb-[20px]">Get start</h1>
                        <h1 className="text-[#437C9D] text-[18px] mb-[40px]">Let's digitize your practice</h1>
                        <ul className="text-[#8597AC] text-[14px]">
                            <li>+27 10 492 6989</li>
                            <li className="my-[20px]">hello@wisemind.co.za</li>
                            <li className="md:w-11/12 lg:w-full">Pendoring Office Park 299, Blackheath 2195</li>
                        </ul>
                    </div>
                    <div className="md:w-[494px] md:h-[524px] p-[54px] border shadow-xl rounded-xl">
                        <form className="flex flex-col text-[14px]" method="POST" onSubmit={handleSubmit}>
                            <input required value={name} placeholder="First name" onChange={(e) => setName(e.target.value)} className="outline-primary-blue h-[44px] border rounded-full pl-2 focus:outline-blue-500"></input>
                            <input required type="email" value={email} placeholder="Email Address" onChange={(e) => setEmail(e.target.value)} className="outline-primary-blue h-[44px] border rounded-full pl-2 my-[24px] focus:outline-blue-500"></input>
                            <input required value={phoneNumber} placeholder="Phone number" onChange={(e) => setPhoneNumber(e.target.value)} className="outline-primary-blue h-[44px] border rounded-full pl-2 focus:outline-blue-500"></input>
                            <textarea required value={message} placeholder="Message" onChange={(e) => setMessage(e.target.value)} className="outline-primary-blue border rounded-xl p-2 focus:outline-blue-500 h-[144px] my-[24px]"></textarea>
                            <button type="submit" className="text-white mb-10 bg-[#437C9D] transition hover:bg-primary-blue h-[44px] rounded-full">{sent ? "Sent" : "Send message"}</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}