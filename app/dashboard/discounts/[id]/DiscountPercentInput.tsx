import { Input } from "@chakra-ui/react"

const DiscountPercentInput = ({ percent, setPercent }: { percent: number, setPercent: (percent: number) => void }) => {
  return (
    <>
      <Input
        bg={'white'}
        placeholder="Enter Percent"
        type="number"
        min={1}
        max={100}
        value={percent.toString()}
        onChange={(percent) => setPercent(parseFloat(percent.target.value))}
      />
    </>
  )
}

export default DiscountPercentInput
