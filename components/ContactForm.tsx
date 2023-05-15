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
    const [formInputs, setFormInputs] = useState({
        name: false,
        phoneNumber: false,
        message: false
    })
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
        setFormInputs({ ...errors })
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
            <div className="flex flex-col items-center">
                <h1 className="font-bold text-2xl w-full sm:text-3xl flex items-center justify-center" style={{ height: "87px", backgroundColor: "#F0F3FE" }}>Contact Us</h1>
                <div className="mt-16 border rounded-xl w-11/12 flex items-center justify-center sm:w-9/12">
                    <div className="w-11/12 p-4">
                        <h1 className="mb-5  text-3xl font-semibold sm:pt-5">Want us to contact you?</h1>
                        <form className="flex flex-col" method="POST" onSubmit={handleSubmit}>
                            <input value={name} placeholder="First name" onChange={(e) => setName(e.target.value)} className="outline-primary-blue border rounded-xl mt-5 pl-2 focus:outline-blue-500" style={{ height: "55px" }}></input>
                            {formInputs.name && <h1 className="text-red-500">*Please enter your name</h1>}
                            <input value={phoneNumber} placeholder="Phone number" onChange={(e) => setPhoneNumber(e.target.value)} className="outline-primary-blue border rounded-xl mt-5 pl-2 focus:outline-blue-500" style={{ height: "55px" }}></input>
                            {formInputs.phoneNumber && <h1 className="text-red-500">*Please enter your phone number</h1>}
                            <textarea value={message} placeholder="Message" onChange={(e) => setMessage(e.target.value)} className="outline-primary-blue border rounded-xl mt-5 p-2 focus:outline-blue-500" style={{ height: "150px" }}></textarea>
                            {formInputs.message && <h1 className="text-red-500">*Please enter leave us a message</h1>}
                            <button type="submit" className="mt-4 rounded text-white mb-10 bg-primary-blue transition hover:bg-light-blue" style={{ width: "136px", height: "43px" }}>{sent ? "Sent" : "Send message"}</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}