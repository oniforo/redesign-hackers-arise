// https://www.hackers-arise.com/linux-fundamentals

import Banner from '@/app/components/ui/Banner'
import Grid from '@mui/material/Grid'

import PostCard from '@/app/components/ui/PostCard'

import posts from './data.json'

export const metadata = {
    title: "Linux Fundamentals",
    description: "To become a professional hacker, you must know Linux. This area will focus on updating and upgrading your Linux skills."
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