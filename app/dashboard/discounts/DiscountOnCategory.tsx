"use client"
import DiscountForm, { DiscountType } from "./DiscountForm"
import SeconaryTitle from "./SeconaryTitle"


const DiscountOnCategory = () => {



    return (
        <>
            <SeconaryTitle title={'Category Discount Management'} />
            <DiscountForm DiscountT={DiscountType.category} />
        </>
    )
}

export default DiscountOnCategory
