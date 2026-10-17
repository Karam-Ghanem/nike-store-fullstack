'use client'
import { Button, CloseButton, Dialog, Portal, Text } from "@chakra-ui/react"
import { product } from "@prisma/client"
import axios from "axios"
import { useRouter } from "next/navigation"

const UnArchiveDialog = ({ item }: { item: product }) => {

    const router = useRouter()

  return (
    <>
          <Dialog.Root>
              <Dialog.Trigger asChild>
                  {/* ******************   here button to open     ******************************************* */}
                  <Button bg={'#f6f6f6'} color={'red'}
                      _hover={{ bg: 'red', color: '#f6f6f6' }}

                  >X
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
                              <Button
                                  bg={'#f6f6f6'}
                                  fontWeight={'medium'}

                                  color={'red'}
                                  _hover={{ bg: 'red', color: '#f6f6f6' }}
                                  onClick={async () => {
                                      await axios.patch('/api/products/' + item.id, {
                                          isArchived: false,
                                          archivedAt: new Date(),
                                      })
                                      router.refresh()
                                  }}
                              >Yes
                              </Button>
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
