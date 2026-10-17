import { Box, Checkbox, Input, SimpleGrid, Text } from "@chakra-ui/react";
import  ProductForm, { CustomProduct } from "./ProductForm";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { size } from "@prisma/client";
import { useFieldArray, useFormContext } from "react-hook-form";

const SizesAndQuantities = ({ selectedProduct}: { selectedProduct?: CustomProduct |null}) => {


    const { data: Sizes } = useQuery<size[]>({
        queryKey: ['sizes'],
        queryFn: () => axios.get('/api/sizes').then(res => res.data),
        staleTime: 60 * 1000,
        retry: 3,
    })





    // const { register, control} = useForm<ProductForm>({
    //     defaultValues: {
    //         gender: selectedProduct && selectedProduct?.gender || undefined,
    //         category: selectedProduct && selectedProduct?.category || undefined,
    //         description: selectedProduct ? selectedProduct?.description ?? undefined : "",
    //         image: selectedProduct ? (selectedProduct?.image || "/LandingPage/landingPagShoese.png") : undefined,
    //     },
    // });

    const {control,register} = useFormContext<ProductForm>()

    const { fields, append, remove } = useFieldArray({
        control,
        name: "stocks",
    });

  return (
    <>
          <Box>
              <Box marginBottom={5} className="Sizes">
                  <Text>Sizes : </Text>
                  <Box padding={2} border={'2px solid #a800b7'}>
                      {Sizes?.map((s) => (
                          <Checkbox.Root
                              defaultChecked={selectedProduct?.stocks.map(stock => stock.size.value).includes(s.value) ? true : false}
                              key={s.id}
                              marginEnd={4}
                              onCheckedChange={(e) => {
                                  if(e.checked){
                                      append({ sizeId: s.id, quantity: 1 });
                                  } else {
                                      const currentIndex = fields.findIndex(f =>f.sizeId === s.id);
                                      if (currentIndex !== -1) remove(currentIndex);
                                  }
                              }}
                          >
                              <Checkbox.HiddenInput />
                              <Checkbox.Control />
                              <Checkbox.Label>{s.value}</Checkbox.Label>
                          </Checkbox.Root>
                      ))}
                  </Box>
              </Box>

              <SimpleGrid columns={{ base: 2 }} gap={10} marginBottom={4}>
                  {fields.map((selectedSize, index) => {
                      const sizeObj = Sizes?.find(s => s.id === selectedSize.sizeId);
                      return (
                          <Box key={selectedSize.id} marginBottom={2} className="Quantities">
                              <Text fontSize={{ base: 14 }}>quantity for size {sizeObj?.value || selectedSize.sizeId}</Text>
                              <Input {...register(`stocks.${index}.quantity` as const, { valueAsNumber: true })} type="number" border={'2px solid #a800b7'} />
                              <Input type="hidden" {...register(`stocks.${index}.sizeId` as const, { valueAsNumber: true })} />
                          </Box>
                      );
                  })}
              </SimpleGrid>
          </Box>
    </>
  )
}

export default SizesAndQuantities
