// https://www.hackers-arise.com/hacking-fundamentals-1

import Banner from '@/app/components/ui/Banner'
import Grid from '@mui/material/Grid'

import PostCard from '@/app/components/ui/PostCard'

import posts from './data.json'

export const metadata = {
    title: "Hacking Fundamentals",
    description: "The section is dedicated to conveying some basic skills and knowledge that every hacker needs to acquire."
}

const Fundamentals = () => {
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

export default Fundamentals