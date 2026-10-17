import { Box, Flex, Text } from "@chakra-ui/react";
import { UploadButton } from "../utils/uploadthing";
import Image from "next/image";
import { useFormContext } from "react-hook-form";

const UploadingFile = () => {

    // const { watch, setValue } = useForm<ProductForm>({
    //     defaultValues: {
    //         image: selectedProduct ? (selectedProduct?.image || "/LandingPage/landingPagShoese.png") : undefined,
    //     },
    // })

    const { setValue,watch } = useFormContext() // retrieve all hook methods
    const image = watch("image");

  return (
    <>
          <Box className="Uploading File">
              <Flex marginY={4}>
                  <UploadButton
                      endpoint="imageUploader"
                      onClientUploadComplete={(res) => {
                          if (res && res[0]) {
                              const url = res[0].ufsUrl;
                              setValue("image", url);
                              alert("Successfully!");
                          }
                      }}
                      onUploadError={(error: Error) => {
                          alert(`Error: ${error.message}`);
                      }}
                  />
              </Flex>
              <Box className="Show Image">
                  {image && (
                      <Box marginTop={2}>
                          <Text fontSize="sm" color="green.500">Successfully</Text>
                          <Box width={300} height={300}>
                              <Image src={image} alt="Uploaded product" width={200} height={200} style={{ width: "100%", height: "auto", borderRadius: "8px" }} />
                          </Box>
                      </Box>
                  )}
              </Box>
          </Box>
    </>
  )
}

export default UploadingFile
