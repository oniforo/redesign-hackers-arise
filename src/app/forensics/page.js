// https://www.hackers-arise.com/forensics

import Banner from '@/app/components/ui/Banner'
import Grid from '@mui/material/Grid'

import PostCard from '@/app/components/ui/PostCard'

import posts from './data.json'

export const metadata = {
    title: "Digital Forensics",
    description: "Digital forensics is the discipline of determining the who, what, where, how and when of what took place on a digital system."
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