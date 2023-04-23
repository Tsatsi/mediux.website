import Button from "./Button";
import Image from "next/image";
import styles from "../styles/home.module.css";

export default function MainHeader() {

return(
      <div className="w-11/12 sm:w-9/12 flex flex-col items-center">
          <header className="flex flex-col items-center">
              <h1 className="sm:text-4xl font-bold text-center sm:w-6/12 pt-4 sm:pt-12">Get the latest medical practice efficiency insights delivered straight to your inbox</h1>
              <h1 className="text-center sm:w-6/12 my-5">Manage your practice efficiently while reducing the risk of litigation</h1>
          </header>
          <Button text="Request a demo" textColor="#ffffff"color="#0B1B50" marginBottom={25}/>
          <Image src="/img/help.png" width={900} height={300} alt=""/>
      </div>
  )
}
