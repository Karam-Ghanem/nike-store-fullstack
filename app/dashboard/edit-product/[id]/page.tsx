import type { Metadata } from "next"
import ProductForm from "@/app/products/ProductForm"
import MainTitle from "@/app/puplicComponents/MainTitle"
import prisma from "@/prisma/client"

interface Props {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const currentId = parseInt(id)

  if (Number.isNaN(currentId)) {
    return { title: "Edit Product" }
  }

  const product = await prisma.product.findUnique({
    where: { id: currentId },
    select: { name: true },
  })

  return {
    title: product?.name ? `Edit ${product.name}` : "Edit Product",
  }
}

const EditSelectedProduct = async ({ params }: Props) => {
  const { id } = await params
  const currentId = parseInt(id)

  if (Number.isNaN(currentId)) {
    return <MainTitle title="Invalid Product ID" />
  }

  const selectedProduct = await prisma.product.findUnique({
    where: {
      id: currentId,
    },
    include: {
      stocks: {
        include: {
          size: true,
        },
      },
    },
  })

  if (!selectedProduct) {
    return <MainTitle title="Product Not Found" />
  }

  const normalizedProduct = {
    ...selectedProduct,
    isDiscounted: Boolean(selectedProduct.isDiscounted),
    oldPrice: selectedProduct.oldPrice ?? 0,
  }

  return (
    <>
      <MainTitle title={`edit product ${selectedProduct.name}`} />
      <ProductForm selectedProduct={normalizedProduct} />
    </>
  )
}

export default EditSelectedProduct