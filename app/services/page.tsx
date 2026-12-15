import type { Metadata } from "next"
import MainTitle from "../puplicComponents/MainTitle"
import ServicesSection from "../puplicComponents/ServicesSection"

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Explore the services and shopping benefits offered at Nike Store.",
}

const ServicesPage = () => {
  return (
    <>
      <MainTitle title="our services" />
      <ServicesSection />
    </>
  )
}

export default ServicesPage