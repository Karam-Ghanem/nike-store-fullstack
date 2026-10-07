import { FaHeart, FaShoppingCart, FaUser } from "react-icons/fa";



export const headerLinks = [
    { label: "Home", value: "/" },
    { label: "Products", value: "products" },
    { label: "About", value: "about" },
    { label: "Review", value: "reviews" },
    { label: "Services", value: "services" },
    { label: "My Purchases", value: "my_purchases" },
    { label: "DashBoard", value: "dashboard" },
];



export const headerIcon = [
    { icon: <FaHeart color='#7008e7' />, value: "heart" },
    { icon: <FaShoppingCart color='#7008e7' />, value: "cart" },
    { icon: <FaUser color='#7008e7' />, value: "user" },
]