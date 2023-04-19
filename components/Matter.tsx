import Image from "next/image"
export default function Matter(){
    return(
        <div className="flex flex-col items-center" style={{height:"636px"}}>
            <div className="flex flex-col h-full justify-center">
            <div className="w-full flex justify-center ">
            <h1 className="font-bold text-center sm:pt-10 pb-5 sm:text-6xl sm:w-4/12">Why Medical matters to us</h1>
            </div>
            <div className="sm:flex sm:justify-center sm:items-center sm:h-1/2">
            <div className="sm:flex sm:w-9/12">
                <div className="flex mt-4 px-4">
                    <div>
                        <Image src="/img/user-icon.svg" width={40} height={60} alt=""/>
                    </div>
                    <div className="w-fit px-2">
                        <h1 className="font-bold mb-2">What is Medical User Expererience?</h1>
                        <p>
                            Medical user experience is a term we have come to use to capture how doctors 
                            and patients really engage with technology in the healthcare industry
                        </p>
                    </div>
                </div>
                <div className="flex mt-4 px-4">
                    <div>
                        <Image src="/img/star-icon.svg" width={40} height={60} alt=""/>
                    </div>
                    <div className="w-fit px-2">
                        <h1 className="font-bold mb-2">Why it is important?</h1>
                        <p>
                        Medical User Experience focuses on creating meaningful and
                         positive experiences for users, and it considers the user's 
                         needs, wants, goals, and expectations.
                        </p>
                    </div>
                </div>
                <div className="flex mt-4 px-4">
                    <div>
                        <Image src="/img/check-icon.svg" width={40} height={60} alt=""/>
                    </div>
                    <div className="w-fit px-2">
                        <h1 className="font-bold mb-2">How we've applied it</h1>
                        <p>
                            As a team of medical professionals we understand the concerns of 
                            doctors and patients and have made it our mission to build technology 
                            that makes it easier to deliver quality healthcare and to receive quality healthcare.
                        </p>
                    </div>
                </div>
            </div>
            </div>
            </div>
        </div>
    )
}