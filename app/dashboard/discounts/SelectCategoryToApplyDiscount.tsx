'use client'
import {  Portal, Select, createListCollection } from "@chakra-ui/react"
import { Category } from "@prisma/client"


const SelectCategoryToApplyDiscount = ({ setSelectedCategory }: { setSelectedCategory: (selectedCategory:Category)=>void}) => {
    const categories = Object.values(Category)

    const Categories = createListCollection({
        items: categories
    })

  return (
    <>
          <Select.Root collection={Categories} size="sm" marginBottom={5} >
              <Select.HiddenSelect />
              <Select.Control bg={'white'}>
                  <Select.Trigger>
                      <Select.ValueText placeholder="Select Category" />
                  </Select.Trigger>
                  <Select.IndicatorGroup>
                      <Select.Indicator />
                  </Select.IndicatorGroup>
              </Select.Control>
              <Portal>
                  <Select.Positioner>
                      <Select.Content>
                          {Categories.items.map((category) => (
                              <Select.Item item={category} key={category} onClick={()=>setSelectedCategory(category)}>
                                  {category}
                                  <Select.ItemIndicator />
                              </Select.Item>
                          ))}
                      </Select.Content>
                  </Select.Positioner>
              </Portal>
          </Select.Root>
    </>
  )
}

export default SelectCategoryToApplyDiscount
