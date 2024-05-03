import { RefreshCcw, X } from "lucide-react";
import { useState } from "react";
import TickIcon from "./icons/TickIcon";

export default function ModalForm() {
    const [firstName, setFirstName] = useState<string>("");
    const [lastName, setLastName] = useState<string>("");
    const [organisationName, setOrgansationName] = useState<string>("");
    const [jobTitle, setJobTitle] = useState<string>("");
    const [email, setEmail] = useState<string>("");
    const [phoneNumber, setPhoneNumber] = useState<string>("");
    const [sent, setSent] = useState<boolean>(false);
    const [loader, setLoader] = useState<boolean>(false);

    function closeModal() {
        setSent(false)
        const modal = document.getElementById("dialog");
        modal?.classList.remove("flex");
        modal?.classList.add("hidden");
        modal?.classList.remove("opacity-100");
    }

    function handleSubmit(e: any) {
        e.preventDefault();
        setLoader(true)
        const data = {
            firstName: firstName,
            lastName: lastName,
            email: email,
            phoneNumber: phoneNumber,
            organisationName: organisationName,
            jobTitle: jobTitle

        }
        fetch('/api/hubspot', {
            method: "POST",
            body: JSON.stringify(data)
        }).then((res) => {
            if (res.status === 200) {
                setLoader(false)
                setSent(true);
                setFirstName("");
                setLastName("")
                setEmail("");
                setPhoneNumber("");
                setOrgansationName("");
                setJobTitle("");
            }
            else {
                alert("Something went wrong, please try again")
                setSent(false)
                setLoader(false)
            }

        })
    }
    return (

        <div className="w-11/12 bg-white md:w-[494px] p-[24px] md:px-[54px] border shadow-xl rounded-xl">
            <div className="w-full flex justify-end mb-[24px]">
                <button type="button" onClick={closeModal}>
                    <X />
                </button>
            </div>
            <form className={`${sent ? "hidden" : "block"} w-full flex flex-col`} method="POST" onSubmit={handleSubmit}>
                <label htmlFor="name" className="text-[14px]">Name</label>
                <input id="name" required value={firstName} placeholder="name*" onChange={(e) => setFirstName(e.target.value)} className="text-[14px] outline-primary-blue h-[44px] border rounded-full px-[24px] focus:outline-blue-500 mb-[24px]" />
                <label htmlFor="surname" className="text-[14px]">Surname</label>
                <input id="surname" required value={lastName} placeholder="surname*" onChange={(e) => setLastName(e.target.value)} className="text-[14px] outline-primary-blue h-[44px] border rounded-full px-[24px] focus:outline-blue-500 mb-[24px]" />
                <label htmlFor="organisationName" className="text-[14px]">Organisation Name</label>
                <input value={organisationName} placeholder="Organisation/ Practice Name" onChange={(e) => { setOrgansationName(e.target.value) }} className="text-[14px] outline-primary-blue h-[44px] border rounded-full px-[24px] mb-[24px] focus:outline-blue-500" />
                <label htmlFor="jobTitle" className="text-[14px]">Job Title</label>
                <input value={jobTitle} placeholder="Job Title" onChange={(e) => { setJobTitle(e.target.value) }} className="text-[14px] outline-primary-blue h-[44px] border rounded-full px-[24px] focus:outline-blue-500 mb-[24px]" />
                <label htmlFor="email" className="text-[14px]">Email Address</label>
                <input required type="email" value={email} placeholder="Email Address*" onChange={(e) => setEmail(e.target.value)} className="text-[14px] outline-primary-blue h-[44px] border rounded-full px-[24px] focus:outline-blue-500 mb-[24px]" />
                <label htmlFor="phoneNumber" className="text-[14px]">Phone number</label>
                <input required value={phoneNumber} placeholder="Phone number*" onChange={(e) => setPhoneNumber(e.target.value)} className="text-[14px] outline-primary-blue h-[44px] border rounded-full px-[24px] focus:outline-blue-500 mb-[24px]" />
                <button type="submit" className="bg-[#437C9D] text-white hover:bg-[#437C9D] hover:text-white h-[44px] hover:border-none rounded-full border text-[14px] mr-[13px] flex items-center justify-center w-full">{!loader ? "Submit" : <RefreshCcw className="mr-2 h-4 w-4 animate-spin" />}</button>
            </form>
            <div className={`${sent ? "block" : "hidden"} w-full flex flex-col items-center`}>
                <TickIcon />
                <h1 className="font-semibold text-center text-[#19314E] lg:text-[28px] mb-[24px]">{`Successfully submitted. Thank you :)`}</h1>
                <button onClick={closeModal} type="button" className="bg-[#437C9D] text-white hover:bg-[#437C9D] hover:text-white h-[44px] hover:border-none rounded-full border text-[14px] mr-[13px] flex items-center justify-center w-full">Close</button>
            </div>
        </div>
    )
}