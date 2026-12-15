import type { Metadata } from 'next'
import TextSectionAbout from '../puplicComponents/TextSectionAbout'
import MainTitle from '../puplicComponents/MainTitle'

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn more about Nike Store, our mission, and the full-stack e-commerce experience.',
}

const AboutPage = () => {
  return (
    <>
      <MainTitle title='about us ' />
      <TextSectionAbout />
    </>
  )
}

export default AboutPage