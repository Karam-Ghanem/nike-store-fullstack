'use client'
import { Portal, Select, createListCollection } from "@chakra-ui/react"
import { Category, RequestStatus, Role, User } from "@prisma/client"
import { Gender } from "@prisma/client"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
 import { useQuery } from "@tanstack/react-query"
import axios from "axios"

enum Show{
    hidden,
    showen,
}

enum Status{
    PAID,
    PENDING
}



const FilterByComponent = ({ filterationBy }: { filterationBy: string }) => {

    const pathName = usePathname()
    const myOrders = pathName.includes('/myProfile/myOrders')
    const disconuntsPage = pathName.includes('/dashboard/discounts')

    // const fiterationList = filterationBy == "category" ? Object.values(Category) : Object.values(Gender)

    let fiterationList
    if(filterationBy=="category"){
        fiterationList = Object.values(Category) 
    }
    if(filterationBy=="gender"){
        fiterationList = Object.values(Gender) 
    }
    if(filterationBy=="show"){
        fiterationList = Object.values(Show).filter(val => typeof val === 'string');
    }
    if(filterationBy=="status"){
        fiterationList = Object.values(Status).filter(val => typeof val === 'string');
    }
    if (filterationBy =="return-status"){
        fiterationList = Object.values(RequestStatus).filter(val => typeof val === 'string');
    }

    const { data: users } = useQuery<User[]>({
        queryKey: ['users'],
        queryFn: async () => await axios.get('/api/users').then(res => res.data)
    })

    if(filterationBy=="user"){
        const currentUsers = users?.map(user=>user.name)
        const uniqueUsers = [...new Set(currentUsers)]
        fiterationList = uniqueUsers ;
    }
    if(filterationBy=="role"){
        fiterationList = Object.values(Role).filter(val => typeof val === 'string');
    }


    const ListCollection = createListCollection({
        items: ["All", ...(fiterationList || [])]
    })

    const searchParams = useSearchParams() 
    const userFilter = searchParams.get('user')
    const statusFilter = searchParams.get('status')

    const handleSelectValue = (value: string | null) => {
        const params = new URLSearchParams(searchParams.toString())

        if (value && value !== "All") {
            params.set(filterationBy, value) 
        } else {
            params.delete(filterationBy) 
        }

        if (filterationBy == "show"){
            router.push(`/dashboard/all-reviews?${params.toString()}`)
        }
        if (filterationBy == "status"||filterationBy=="user"){
            if (myOrders)
                router.push(`/myProfile/myOrders?${params.toString()}`)
            else
             router.push(`/dashboard/orders?${params.toString()}`)
        }
    
        if (filterationBy == "role") {
            router.push(`/dashboard/users?${params.toString()}`)

        }
        if(filterationBy=='category' || filterationBy=='gender'){
            if (disconuntsPage) router.push(`/dashboard/discounts?${params.toString()}`)
            else router.push(`/products?${params.toString()}`)
        }
        if (filterationBy == "return-status") {
            router.push(`/my_purchases?${params.toString()}`)

        }
    }

    const router = useRouter()

    return (
        <>
            <Select.Root collection={ListCollection} size="sm" width="280px" bg={'white'} border={'3px solid #6c14d0'} borderRadius={20} variant={'ghost'}>
                <Select.HiddenSelect />
                <Select.Control>
                    <Select.Trigger>
                        <Select.ValueText placeholder={filterationBy=="user" ? userFilter ? userFilter:`Filter By user ` : filterationBy=="status" ? statusFilter ? statusFilter : `Filter By Status`:`Filter By ${filterationBy}`} />
                    </Select.Trigger>
                    <Select.IndicatorGroup>
                        <Select.Indicator />
                    </Select.IndicatorGroup>
                </Select.Control>
                <Portal>
                    <Select.Positioner>
                        <Select.Content>
                            {ListCollection.items.map((item) => (
                                <Select.Item  item={item} key={item} onClick={() => {
                                    handleSelectValue(item)
                                }}>
                                    {item}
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

export default FilterByComponent
