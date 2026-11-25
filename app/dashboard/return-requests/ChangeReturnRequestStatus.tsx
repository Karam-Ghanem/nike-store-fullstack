"use client"

import { Portal, Select, createListCollection } from "@chakra-ui/react"
import { RequestStatus } from "@prisma/client"


const ChangeReturnRequestStatus = ({ requestStatus, setReturnRequestStatus }: {requestStatus:RequestStatus, setReturnRequestStatus: (returnRequestStatus: RequestStatus) => void }) => {

    const requestStatuses = Object.values(RequestStatus) 


    const requestsStatuses = createListCollection({
        items: requestStatuses
    })


  return (
    <>
          <Select.Root collection={requestsStatuses} size="sm" >
              <Select.HiddenSelect />
              <Select.Control>
                  <Select.Trigger>
                      <Select.ValueText placeholder={requestStatus ? requestStatus: "Select Status"} />
                  </Select.Trigger>
                  <Select.IndicatorGroup>
                      <Select.Indicator />
                  </Select.IndicatorGroup>
              </Select.Control>
              <Portal>
                  <Select.Positioner>
                      <Select.Content>
                          {requestsStatuses.items.map((reqStatus) => (
                              <Select.Item item={reqStatus} key={reqStatus}
                                  onClick={() => setReturnRequestStatus(reqStatus)}
                              >
                                  {reqStatus}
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

export default ChangeReturnRequestStatus
