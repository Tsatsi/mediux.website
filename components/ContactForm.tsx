import { useState } from "react";
import { RefreshCcw } from 'lucide-react';

export default function ContactForm() {
    const [name, setName] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");
    const [message, setMessage] = useState("");
    const [sent, setSent] = useState(false);
    const [email, setEmail] = useState("");
    const [loader, setLoader] = useState(false);

    function handleSubmit(e: any) {
        e.preventDefault();
        const data = {
            name: name,
            email: email,
            phoneNumber: phoneNumber,
            message: message
        }
        setLoader(true)
        fetch('/api/contact', {
            method: "POST",
            body: JSON.stringify(data)
        }).then((res) => {
            if (res.status === 200) {
                setLoader(false)
                setSent(true);
                setName("");
                setEmail("");
                setPhoneNumber("");
                setMessage("");

            }
            else {
                alert("Something went wrong, please try again")
            }
        })
    }

    return (
        <div>
            <div className="flex justify-center mt-[40px] mb-[80px]">
                <div className="xl:w-[1240px] w-11/12 md:flex md:justify-between">
                    <div className="md:mt-[50px] mb-[24px] md:mb-0">
                        <h1 className="text-[40px] text-[#19314E] font-semibold mb-[20px]">Contact us</h1>
                        <h1 className="text-[#437C9D] text-[18px] mb-[40px]">Let's digitize your clinic or practice</h1>
                        <ul className="text-[#8597AC] text-[14px]">
                            <li>+27 10 492 6989</li>
                            <li className="my-[20px]">hello@wisemind.co.za</li>
                            <li className="md:w-11/12 lg:w-full">Pendoring Office Park 299, Blackheath 2195</li>
                        </ul>
                    </div>
                    <div>
                        <form className="md:w-[494px] p-[24px] md:p-[54px] border shadow-xl rounded-xl flex flex-col" method="POST" onSubmit={handleSubmit}>
                            <label htmlFor="name" className="text-[14px]">Name</label>
                            <input id="name" required value={name} placeholder="name" onChange={(e) => setName(e.target.value)} className="text-[14px] outline-primary-blue h-[44px] border rounded-full px-[24px] focus:outline-blue-500 mb-[24px]" />
                            <label htmlFor="email" className="text-[14px]">Email address</label>
                            <input id="email" required type="email" value={email} placeholder="Email Address" onChange={(e) => setEmail(e.target.value)} className="text-[14px] outline-primary-blue h-[44px] border rounded-full px-[24px] mb-[24px] focus:outline-blue-500" />
                            <label htmlFor="phoneNumber" className="text-[14px]">Phone number</label>
                            <input id="phoneNumber" required value={phoneNumber} placeholder="Phone number" onChange={(e) => setPhoneNumber(e.target.value)} className="text-[14px] outline-primary-blue h-[44px] border rounded-full px-[24px] focus:outline-blue-500 mb-[24px]" />
                            <textarea required value={message} placeholder="Message" onChange={(e) => setMessage(e.target.value)} className="text-[14px] outline-primary-blue border rounded-xl px-[24px] pt-2 focus:outline-blue-500 h-[144px] my-[24px]" />
                            <button disabled={sent} type="submit" className={` text-white hover:text-white h-[44px] hover:border-none rounded-full border text-[14px] mr-[13px] flex items-center justify-center w-full ${sent ? "opacity-50 bg-[#19314E]" : "bg-[#437C9D] opacity-100"}`}>{!sent && !loader ? "Submit" : sent && !loader ? "Submitted :) Thank you!" : <RefreshCcw className="mr-2 h-4 w-4 animate-spin" />}</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}