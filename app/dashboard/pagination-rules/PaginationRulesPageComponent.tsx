'use client'
import MainTitle from "@/app/puplicComponents/MainTitle"
import {  Center, Table } from "@chakra-ui/react"
import { pagination } from "@prisma/client"
import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import EditPageSizeDialog from "./EditPageSizeDialog"

const PaginationRulesPageComponent = ({ initialPaginationsRules }: { initialPaginationsRules :pagination[]}) => {

    const {data:paginationRules} = useQuery<pagination[]>({
        queryKey:['pagination-rules'],
        queryFn:async()=>await axios.get(`/api/pagination`).then(res=>res.data),
        initialData: initialPaginationsRules
    })

    if(!paginationRules || (paginationRules.length<1))
        return <MainTitle title="no pagination rules to show"/>

  return (
    <>
          <Center>
              < Table.Root size="sm" showColumnBorder maxW={800}>
                  <Table.Header>
                      <Table.Row>
                          <Table.ColumnHeader fontWeight={'bold'} textAlign={'center'}>Order</Table.ColumnHeader>
                          <Table.ColumnHeader fontWeight={'bold'} textAlign={'center'}>Pagination On</Table.ColumnHeader>
                          <Table.ColumnHeader fontWeight={'bold'} textAlign={'center'}>Page Size</Table.ColumnHeader>
                      </Table.Row>
                  </Table.Header>
                  <Table.Body>
                      {paginationRules.map((pagenationRule, index) => {
                          return (
                              <Table.Row key={pagenationRule.id}>
                                  <Table.Cell color={'#7008e7'} textAlign={'center'}>{index + 1}</Table.Cell>
                                  <Table.Cell color={'#7008e7'} textAlign={'center'}>
                                      {pagenationRule.paginationOn}
                                  </Table.Cell>
                                  <Table.Cell color={'#7008e7'} textAlign={'center'}>
                                      <EditPageSizeDialog paginationId={pagenationRule.id} pageSize={pagenationRule.pageSize}/>
                                  </Table.Cell>
                              </Table.Row>
                          )
                      })}
                  </Table.Body>
              </Table.Root>
          </Center>
    </>
  )
}

export default PaginationRulesPageComponent
