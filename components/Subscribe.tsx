import { useState } from "react"
import ArrowIcon from "./icons/ArrowIcon"


export default function Subscribe() {
    const [email, setEmail] = useState("")
    const [isSubscribed, setIsSubscribed] = useState(false)
    const [emailMessage, setEmailMessage] = useState("")

    function validateEmail() {
        const regex = /^(([^<>()[\]\.,;:\s@\"]+(\.[^<>()[\]\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\.,;:\s@\"]+\.)+[^<>()[\]\.,;:\s@\"]{2,})$/i;
        let isValid = true;
        if (email.length <= 0) {
            isValid = false;
            setEmailMessage("*Please enter your email address")
        }
        else if (email.length > 0 && !regex.test(email)) {
            isValid = false;
            setEmailMessage("*Please enter a valid email address")
        }
        else {
            setEmailMessage("")
        }
        return isValid;
    }
    function handleSubmit(e: any) {
        let isValid = validateEmail()
        e.preventDefault()
        if (isValid) {
            const data = { email }
            fetch('/api/subscribe', {
                method: "POST",
                body: JSON.stringify(data)
            }).then((res) => {
                if (res.status === 200) {
                    setIsSubscribed(true)
                    setEmail("")
                    setEmailMessage("Thank you for subscribing to our newsletter")
                }
            })
        }
    }
    return (
        <div className="flex justify-center mt-10 sm:h-48 lg:h-98 h-small">
            <div className="rounded-xl  bg-primary-blue w-11/12 flex justify-center items-center lg:rounded-3xl">
                <div className="flex flex-col items-center">
                    <h1 className="text-xl font-bold text-white text-center sm:text-4xl sm:w-9/12 flex items-center lg:mb-16">Subscribe to receive insights on how to grow your practice</h1>
                    <form method="POST" onSubmit={handleSubmit} className="w-11/12 mt-4 lg:w-7/12 flex justify-center">
                        <div className="flex items-center h-12 sm:w-9/12 lg:h-14 lg:w-full bg-white rounded-xl">
                            <input value={email} onChange={(e) => (setEmail(e.target.value))} className="w-10/12 pl-4 h-full rounded-2xl focus:outline-primary-blue mr-2" placeholder="Enter email address"></input>
                            <button type="submit" className="flex items-center justify-center w-2/12 h-4/5 rounded-xl mr-2" style={{ backgroundColor: "#0B1B50" }}>
                                <ArrowIcon />
                            </button>
                        </div>
                    </form>
                    <h1 className="text-red-500">{emailMessage}</h1>
                </div>
            </div >

        </div >
    )
}