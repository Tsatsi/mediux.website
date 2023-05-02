import { useState } from "react"
import ArrowIcon from "./icons/ArrowIcon"


export default function Subscribe() {
    const [email, setEmail] = useState("")
    const [isSubscribed, setIsSubscribed] = useState(false)
    const [emailErroMessage, setEmailErrorMessage] = useState("")

    function validateEmail() {
        const regex = /^(([^<>()[\]\.,;:\s@\"]+(\.[^<>()[\]\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\.,;:\s@\"]+\.)+[^<>()[\]\.,;:\s@\"]{2,})$/i;
        let isValid = true;
        if (email.length <= 0) {
            isValid = false;
            setEmailErrorMessage("*Please enter your email address")
        }
        else if (email.length > 0 && !regex.test(email)) {
            isValid = false;
            setEmailErrorMessage("*Please enter a valid email address")
        }
        else {
            setEmailErrorMessage("")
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
                }
            })
        }
    }
    return (
        <div className="flex justify-center mt-10">
            <div className="rounded w-11/12 sm:w-9/12 flex justify-center h-56 sm:h-56 items-center" style={{ backgroundColor: "#0B1B50" }}>
                <div className="flex flex-col items-center">
                    <h1 className="text-xl text-white text-center sm:text-4xl sm:w-9/12 flex items-center">Subscribe to receive insights on how to grow your practice</h1>
                    <form method="POST" onSubmit={handleSubmit} className="w-7/12 rounded mt-4">
                        <div className="flex items-center h-10 bg-white rounded ">
                            <input value={email} onChange={(e) => (setEmail(e.target.value))} className="w-10/12 h-4/5 pl-4 rounded focus:outline-blue-500 mr-2" placeholder="Enter email address"></input>
                            <button className="flex items-center justify-center w-2/12 h-4/5 rounded mr-2" style={{ backgroundColor: "#0B1B50" }}>
                                <ArrowIcon />
                            </button>
                        </div>
                    </form>
                    <h1 className="text-red-500">{emailErroMessage}</h1>
                </div>
            </div>

        </div>
    )
}