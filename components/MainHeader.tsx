import Button from "./Button";
import Image from "next/image";
import styles from "../styles/home.module.css";

export default function MainHeader() {

    return (
        <div className="w-11/12 sm:w-9/12 flex flex-col items-center">
            <header className="flex flex-col items-center">
                <h1 className="text-xl font-bold text-center leading-10 sm:pt-12 md:text-5xl lg:text-6xl  lg:w-8/12 pt-4 ">Medical practice management software that drives <span className="" style={{ color: "#576CBC" }}>efficient and profitable practices</span></h1>
                <h1 className="text-center sm:w-5/12 my-5">Manage your practice efficiently with software designed to improve the experience of medical professionals</h1>
            </header>
            <Button text="Request a demo" textColor="#ffffff" color="#0B1B50" marginBottom={25} />
        </div>
    )
}
