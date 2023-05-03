import SignUpIcon from "./icons/SignUpIcon";
import BillingIcon from "./icons/BillingIcon";
import Icon from "./icons/Icon";
import ApplicationIcon from "./icons/ApplicationIcon";
import Bookings from "./icons/Bookings";
import DocumentsIcon from "./icons/DocumentsIcon";
import PerformanceIcon from "./icons/PerformanceIcon";
import EnhanceIcon from "./icons/EnhanceIcon";
import NotesIcon from "./icons/NotesIcon";
import RecordsIcon from "./icons/RecordsIcon";
import ReportIcon from "./icons/ReportsIcon";
import BookingsIcon from "./icons/BookingsIcon";
import StarIcon from "./icons/StarIcon";
import YellowTick from "./icons/YellowTick";
import DoctorIcon from "./icons/DoctorIcon";
import SwitchingIcon from "./icons/SwitchingIcon";
import BluetickIcon from "./icons/BluetickIcon";


interface Props {
    title: string;
    text: string;
    icon: string;
    flex?: boolean
}

const DisplayIcon = ({ icon }: { icon: string }) => {
    switch (icon) {
        case Icon.Signup:
            return <SignUpIcon />
        case Icon.Application:
            return <ApplicationIcon />
        case Icon.Bookings:
            return <Bookings />
        case Icon.Documents:
            return <DocumentsIcon />
        case Icon.Performance:
            return <PerformanceIcon />
        case Icon.Enhance:
            return <EnhanceIcon />
        case Icon.Billing:
            return <BillingIcon />
        case Icon.FeatureBookings:
            return <BookingsIcon />
        case Icon.Notes:
            return <NotesIcon />
        case Icon.Records:
            return <RecordsIcon />
        case Icon.Reports:
            return <ReportIcon />
        case Icon.Bluetick:
            return <BluetickIcon />
        case Icon.Star:
            return <StarIcon />
        case Icon.Tick:
            return <YellowTick />
        case Icon.Doctor:
            return <DoctorIcon />
        case Icon.Switching:
            return <SwitchingIcon />
        default:
            return <>{icon}</>;
    }
}

export default function Card({ title, text, icon, flex }: Props) {
    return (
        <div className={`flex mt-4 px-4 ${flex === true ? "sm:flex-col" : ''} `}>
            <div>
                <DisplayIcon icon={icon} />
            </div>
            <div className="w-fit px-2">
                <h1 className="font-bold mb-2">{title}</h1>
                <p className="sm:w-9/12 text-grey">{text}</p>
            </div>
        </div>
    )
}