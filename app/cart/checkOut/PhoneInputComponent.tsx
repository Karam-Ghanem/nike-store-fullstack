'use client'
import { Box } from '@chakra-ui/react'
import PhoneInput from 'react-phone-input-2'
import 'react-phone-input-2/lib/style.css'
const PhoneInputComponent = ({  setEndNumberForm }: { currentPhoneNumber?:string ,setEndNumberForm: (endNumberForm:string)=>void}) => {
  
  return (
    <>
    <Box marginBottom={10}>
        <PhoneInput
          country={'sy'}
          onChange={(phoneValue, countryData: { countryCode: string, dialCode :string}) => {
            const {dialCode} = countryData
            const lengthOfCountyCode = dialCode.length
            const numberWithnCode = phoneValue.slice(lengthOfCountyCode)
            setEndNumberForm(`+${dialCode} ${numberWithnCode}`)
          }}
        />
    </Box>
    </>
  )
}

export default PhoneInputComponent
