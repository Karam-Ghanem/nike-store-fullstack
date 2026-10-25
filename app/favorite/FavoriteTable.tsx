import { Box } from "@chakra-ui/react"
import FavoriteTableOnLargeDevices from "./FavoriteTableOnLargeDevices"
import FavoriteTableOnSmallDevices from "./FavoriteTableOnSmallDevices"
import { Favorite } from "./page"


const FavoriteTable = ({ favoriteProducts }: { favoriteProducts :Favorite[]}) => {

    return (
        <>
            <Box className="Large Devices" display={{ base: 'none', md: 'block' }}>
                <FavoriteTableOnLargeDevices favoriteProducts={favoriteProducts} />
            </Box>
            <Box className="Small Devices" display={{ base: 'block', md: 'none' }}>
                <FavoriteTableOnSmallDevices favoriteProducts={favoriteProducts} />
            </Box>

        </>

    )
}


export default FavoriteTable