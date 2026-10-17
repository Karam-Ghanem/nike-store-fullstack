import ProductForm, { CustomProduct } from "@/app/products/ProductForm"
import MainTitle from "@/app/puplicComponents/MainTitle"
import prisma from "@/prisma/client"

interface Props{
    params:Promise<{id:string}>
}

const EditSelectedProduct = async({params}:Props) => {

    const {id} = await params
    const currentId = parseInt(id)


    const selectedProduct:CustomProduct |null = await prisma.product.findUnique({
        where:{
            id:currentId
        },
        include:{
          stocks:{
            include:{
              size:true
            }
          }
        }
    }) 

  return (
    <>
    <MainTitle title={`edit product ${selectedProduct?.id}`}/>
      <ProductForm selectedProduct={selectedProduct} />
    </>
  )
}

export default EditSelectedProduct
