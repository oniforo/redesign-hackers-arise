// https://www.hackers-arise.com/networks-basics

import Banner from '@/app/components/ui/Banner'
import Grid from '@mui/material/Grid'

import PostCard from '@/app/components/ui/PostCard'

import posts from './data.json'

export const metadata = {
    title: "Networking Fundamentals",
    description: "Networks are one of the most fundamental skill sets necessary to becoming a master hacker."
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