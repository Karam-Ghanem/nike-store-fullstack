import { FaBars } from "react-icons/fa"

const BurgerMobileIcon = ({isOpened,setIsOpened}:{isOpened:boolean,setIsOpened:(isOpened:boolean)=>void}) => {
  return (
      <FaBars onClick={() => {
          setIsOpened(!isOpened)
      }} color='#a800b7' size={25} />
  )
}

export default BurgerMobileIcon
