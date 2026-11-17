import { BiSupport } from "react-icons/bi";
import { MdRotateLeft } from "react-icons/md";
import { TbTruckDelivery } from "react-icons/tb";


export const featureList = [
    {
        id: 1,
        title: "Fast Delivery",
        icon: <TbTruckDelivery color="#ffa500" />,
        description: "Your Nike shoes arrive swiftly within 24 hours locally!"
    },
    {
        id: 2,
        title: "10 Days Replacement",
        icon: <MdRotateLeft color="#ffa500" />,
        description: "Easy exchanges, no hassle your satisfaction guaranteed!"
    },
    {
        id: 3,
        title: "24 x 7 Support",
        icon: <BiSupport color="#ffa500" />,
        description: "24/7 customer care instant help anytime!"
    }
];
