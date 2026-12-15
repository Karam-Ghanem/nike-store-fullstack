'use client'

import { Switch, Text } from "@chakra-ui/react"
import { useMutation } from "@tanstack/react-query"
import axios from "axios"
import { useSession } from "next-auth/react"
import { usePathname, useRouter } from "next/navigation"
import toast from "react-hot-toast"


const switchRoleRequest = (async () => {

    const {data}=await axios.post<{ role: string }>("/api/demo/switch-role")
    return data
})

const DemoRoleSwitcher = () => {



    const { data: session, status, update } = useSession()
    const router = useRouter()

    
    const { mutate: DemoRoleSwitcher,isPending} = useMutation({
        mutationFn: switchRoleRequest,
        onSuccess: async (data) => {
            await update({ role: data.role })
            router.refresh()
            toast.success('Demo Role Switched Successfully')
        },
        onError: (error) => {
            toast.error(error.toString())
        },
    })

    const pathName = usePathname()
    const isDashboard = pathName.includes('dashboard')
    if (isDashboard) return null
    
    if (process.env.NEXT_PUBLIC_DEMO_MODE !== "true") {
        return null
    }

    if (status !== "authenticated" || !session?.user) {
        return null
    }

    const currentRole = (session.user as { role?: string }).role ?? "USER"
    const isAdmin = currentRole === "SUPERUSER"

    const handleToggleRole = () => {
        if (isPending) return
        DemoRoleSwitcher()
    }

    return (
        <>
            <Text
                fontSize={12}
                marginStart={-5}
                fontWeight="bold"
                display={{ base: "none", md: "block" }}
                title="Demo Mode: Toggle between User and Admin roles"
            >
                {isPending
                    ? "Switching..."
                    : isAdmin
                        ? "Admin Mode"
                        : "Switch to Admin"}
            </Text>
            <Switch.Root
                size={{ base: "xs", md: "md" }}
                colorPalette="purple"
                checked={isAdmin}
                disabled={isPending}
                onCheckedChange={handleToggleRole}
            >
                <Switch.HiddenInput />
                <Switch.Control />
                <Switch.Label />
            </Switch.Root>
        </>
    )
}

export default DemoRoleSwitcher