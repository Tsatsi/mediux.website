import { X } from "lucide-react";
import { useState } from "react";

export default function ModalContactForm() {
    const [name, setName] = useState<string>("");
    const [phoneNumber, setPhoneNumber] = useState<string>("");
    const [message, setMessage] = useState<string>("");
    const [sent, setSent] = useState<boolean>(false);
    const [email, setEmail] = useState<string>("");

    function closeModal() {
        const modal = document.getElementById("dialog");
        modal?.classList.remove("flex");
        modal?.classList.add("hidden");
        modal?.classList.remove("opacity-100");
    }

    function handleSubmit(e: any) {
        console.log("submitted");
    }
    return (

        <form className="w-11/12 bg-white md:w-[494px] p-[24px] md:px-[54px] border shadow-xl rounded-xl flex flex-col" method="POST" onSubmit={handleSubmit}>
            <div className="w-full flex justify-end mb-[24px]">
                <button type="button" onClick={closeModal}>
                    <X />
                </button>
            </div>
            <input required value={name} placeholder="First name" onChange={(e) => setName(e.target.value)} className="text-[14px] outline-primary-blue h-[44px] border rounded-full px-[24px] focus:outline-blue-500" />
            <input required type="email" value={email} placeholder="Email Address" onChange={(e) => setEmail(e.target.value)} className="text-[14px] outline-primary-blue h-[44px] border rounded-full px-[24px] my-[24px] focus:outline-blue-500" />
            <input required value={phoneNumber} placeholder="Phone number" onChange={(e) => setPhoneNumber(e.target.value)} className="text-[14px] outline-primary-blue h-[44px] border rounded-full px-[24px] focus:outline-blue-500" />
            <textarea required value={message} placeholder="Message" onChange={(e) => setMessage(e.target.value)} className="text-[14px] outline-primary-blue border rounded-xl px-[24px] pt-2 focus:outline-blue-500 h-[144px] my-[24px]" />
            <button type="submit" className="bg-[#437C9D] text-white hover:bg-[#437C9D] hover:text-white h-[44px] hover:border-none rounded-full border text-[14px] mr-[13px] flex items-center justify-center w-full">{sent ? "Sent" : "Submit"}</button>
        </form>
    )
}