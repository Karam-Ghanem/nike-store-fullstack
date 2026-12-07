import { FaHeart, FaShoppingCart, FaUser } from "react-icons/fa";



export const headerLinks = [
    { label: "Home", value: "/" },
    { label: "Products", value: "/products" },
    { label: "About", value: "/about" },
    { label: "Review", value: "/reviews" },
    { label: "Services", value: "/services" },
    { label: "My Purchases", value: "/my_purchases" },
    { label: "DashBoard", value: "/dashboard" },
];

export const headerDashBoardLinks = [
    { label: "Pagination Rules", value: "/dashboard/pagination-rules" },
    { label: "Return Requests", value: "/dashboard/return-requests" },
    { label: "Discount Log", value: "/dashboard/discounts-log" },
    { label: "Discounts", value: "/dashboard/discounts" },
    { label: "Sizes", value: "/dashboard/sizes" },
    { label: "Add_Product", value: "/dashboard/add-product" },
    { label: "Edit_Product", value: "/dashboard/edit-product" },
    { label: "Reviews", value: "/dashboard/all-reviews" },
    { label: "Archive_Product", value: "/dashboard/archive-product" },
    { label: "Archive", value: "/dashboard/archive" },
    { label: "Coupons", value: "/dashboard/coupon" },
    { label: "Orders", value: "/dashboard/orders" },
    { label: "Users", value: "/dashboard/users" },
];

export const headerIcon = [
    { icon: <FaHeart color='#7008e7' />, value: "heart",href:'/favorite'},
    { icon: <FaShoppingCart color='#7008e7' />, value: "cart",href:'/cart'},
    { icon: <FaUser color='#7008e7' />, value: "user",href:'/api/auth/signin'},
]