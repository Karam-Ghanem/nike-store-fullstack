import authOptions from "@/app/auth/authOptions";
import { getInitialProducts } from "@/app/products/HelperMethod";
import { Product } from "@/app/products/ProductsData";
import MainTitle from "@/app/puplicComponents/MainTitle";
import ProductsGrid from "@/app/puplicComponents/ProductsGrid";
import PublicController from "@/app/puplicComponents/PuplicController";
import { isAdmin } from "@/app/user/helperMethod";
import { Role } from "@prisma/client";
import { getServerSession } from "next-auth";

const EditProduct = async () => {
  const session = await getServerSession(authOptions);
  if(!session)
    return <MainTitle title="Sign in required"/>

  if  (!isAdmin(session.user.role as Role)) {
    return <MainTitle title="Un Authorized" />;
  }

  const products = await getInitialProducts();

  if(!products || products.length<1)
    return <MainTitle title="no products to show"/>

  return (
    <>
      <MainTitle title="edit product" />
      <PublicController
        firstFilterationBy="category"
        secondFilterationBy="gender"
      />
      <ProductsGrid ActualProducts={products as Product[]} />
    </>
  );
};

export default EditProduct;