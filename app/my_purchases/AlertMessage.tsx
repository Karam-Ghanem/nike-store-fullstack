import { Alert, Button, CloseButton, Dialog, Portal } from "@chakra-ui/react"
import { FiInfo } from "react-icons/fi"
const AlertMessage = () => {
    return (
        <>
            <Dialog.Root >
                <Dialog.Trigger asChild >
                    <Button color={'red'} bg={'white'} size="sm">
                        <FiInfo />
                    </Button>
                </Dialog.Trigger>
                <Portal>
                    <Dialog.Backdrop />
                    <Dialog.Positioner>
                        <Dialog.Content>
                                <Alert.Root status="error" title="You cannot reorder after one hour has passed">
                                    <Alert.Indicator />
                                    <Alert.Title>You cannot reorder after one hour has passed</Alert.Title>
                                </Alert.Root>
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

export default AlertMessage
