// https://www.hackers-arise.com/wireless-hacks

import Banner from '@/app/components/ui/Banner'
import Grid from '@mui/material/Grid'

import PostCard from '@/app/components/ui/PostCard'

import posts from './data.json'

export const metadata = {
    title: 'Wireless Hacking',
    description: "There are many, many ways to hack wireless (Wi-Fi or 802.11) Internet AP's. This section will be dedicated to the many ways."
}

const Linux = () => {
    return (
        <>
            <Banner 
                title={metadata.title}
                subtitle={metadata.description}
            />
            <Grid container spacing={4} mb={4}>
            {
                posts.map((post, i) => (
                    <PostCard key={i} {...post} />
                ))
            }
            </Grid>
        </>
    )
}

export default Linux