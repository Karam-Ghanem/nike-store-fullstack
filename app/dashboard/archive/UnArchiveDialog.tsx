'use client'
import { Button, CloseButton, Dialog, Portal, Spinner, Text } from "@chakra-ui/react"
import { product } from "@prisma/client"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import axios from "axios"
import { useRouter } from "next/navigation"
import { useState } from "react"
import toast from "react-hot-toast"

const UnArchiveDialog = ({ item }: { item: product }) => {

    const [unArchivedProductId, setUnArchivedProductId] = useState(0)

    const router = useRouter()
    const unarchiveProduct = async (productId:number) => await axios.patch('/api/products/' + productId + "/archive", {
        isArchived: false,
        archivedAt: new Date(),
    })
    const queryClient = useQueryClient()
    const {mutate:UnArchiveProduct,isPending:unArchivingPending} = useMutation({
        mutationFn:unarchiveProduct,
        onSuccess:()=>{
            toast.success("UnArchived successfully")
            queryClient.invalidateQueries({queryKey:['products']})
            router.refresh()
        },
        onError:()=>{
            toast.error("UnArchiving failed")
        }
    })

  return (
    <>
          <Dialog.Root>
              <Dialog.Trigger asChild>
                  {/* ******************   here button to open     ******************************************* */}
                  <Button bg={'#f6f6f6'} color={'red'}
                      _hover={{ bg: 'red', color: '#f6f6f6' }}
                  >
                      {
                          (unArchivingPending && (unArchivedProductId == item.id)) ?
                              "UnArchiving...  "
                              :
                              "X"
                      }
                      {(unArchivingPending && (unArchivedProductId == item.id)) && <Spinner size="sm" />}
                  </Button>
                  {/* ******************   here button to open     ******************************************* */}

              </Dialog.Trigger>
              <Portal>
                  <Dialog.Backdrop />
                  <Dialog.Positioner>
                      <Dialog.Content>
                          <Dialog.Header>
                              {/* ************************************************* *dialog title ************************************* * */}
                              <Dialog.Title>Delete Product From Archive</Dialog.Title>
                              {/* ************************************************* *dialog title ************************************* * */}
                          </Dialog.Header>
                          <Dialog.Body>
                              {/* ************************************************* *dialog question ************************************* * */}
                              <Text>
                                  Are You Sure To Delete This Product From Archive !
                              </Text>
                              {/* ************************************************* *dialog question ************************************* * */}
                          </Dialog.Body>
                          <Dialog.Footer>
                              <Dialog.ActionTrigger asChild>
                                  <Button
                                      variant="solid"
                                      bg={'#f6f6f6'}
                                      color={'black'}
                                      _hover={{ bg: '#6c14d0', color: 'white' }}
                                  >Cancel
                                  </Button>
                              </Dialog.ActionTrigger>
                              <Dialog.ActionTrigger asChild>
                                  <Button
                                      bg={'#f6f6f6'}
                                      fontWeight={'medium'}
                                      color={'red'}
                                      _hover={{ bg: 'red', color: '#f6f6f6' }}
                                      onClick={() => {
                                        UnArchiveProduct(item.id)
                                        setUnArchivedProductId(item.id)
                                    }}
                                  >Yes
                                  </Button>
                              </Dialog.ActionTrigger>

                          </Dialog.Footer>
                          <Dialog.CloseTrigger asChild>
                              <CloseButton size="sm" />
                          </Dialog.CloseTrigger>
                      </Dialog.Content>
                  </Dialog.Positioner>
              </Portal>
          </Dialog.Root>
    </>
  )
}

export default UnArchiveDialog
