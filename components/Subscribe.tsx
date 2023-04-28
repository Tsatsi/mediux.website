import { useState } from "react"
import ArrowIcon from "./icons/ArrowIcon"

export default function Subscribe() {
    const [email, setEmail] = useState("")
    function handleSubmit(e: any) {
        e.preventDefault()
        if (email.length > 0) {
            const data = {
                email: email

            }
            console.log(data),
                setEmail("")
        }
    }
    return (
        <div className="flex justify-center mt-10">
            <div className="rounded w-11/12 sm:w-9/12 flex justify-center h-36 sm:h-56 items-center" style={{ backgroundColor: "#0B1B50" }}>
                <div className="flex flex-col items-center">
                    <h1 className="text-xl text-white text-center sm:text-4xl sm:w-9/12 flex items-center">Subscribe to receive insights on how to grow your practice</h1>
                    <form method="POST" onSubmit={handleSubmit} className="w-full flex justify-center relative">
                        <input value={email} onChange={(e) => { setEmail(e.target.value) }} className="w-9/12 sm:w-7/12 h-10 rounded pl-2 mt-4" placeholder="Enter your email" />
                        <button type="submit" className="absolute top-0 righ-0 lg:right-48 mt-5 ml-40 sm:ml-60 rounded w-20 flex justify-center h-8 items-center" style={{ backgroundColor: "#0B1B50" }}>
                            <ArrowIcon />
                        </button>
                    </form>
                </div>
            </div>

        </div>
    )
}