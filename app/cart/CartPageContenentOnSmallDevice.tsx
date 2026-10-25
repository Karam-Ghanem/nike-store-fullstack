'use client'
import { Cart } from "./page"
import TotalAndCoupon from "./TotalAndCoupon"
import CartCardsForSmallDevices from "./CartCardsForSmallDevices"
const CartPageContenentOnSmallDevice = ({ productsCart }: { productsCart: Cart[] }) => {
    return (
        <>
            <CartCardsForSmallDevices productsCart={productsCart} />
            <TotalAndCoupon productsCart={productsCart} />
        </>
    )
}

export default CartPageContenentOnSmallDevice
