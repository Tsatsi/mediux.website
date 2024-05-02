import { twMerge } from "tailwind-merge";

export default function GetStartedButton({ className }: { className?: any }) {
    function openModal() {
        const dialog = document.getElementById("dialog");
        dialog?.classList.remove("hidden");
        dialog?.classList.add("flex");
        setTimeout(() => {
            dialog?.classList.add("opacity-100");
        }, 200)
    }
    return (
        <button type="button" onClick={openModal} className={twMerge(" w-[128px] h-[44px] rounded-full text-[14px] mr-[13px] flex items-center justify-center", className)}> Get started</button>
    )
}