// https://github.com/mui/material-ui/blob/v5.14.10/docs/data/material/getting-started/templates/blog/Blog.js

import { Container, IconButton, Typography } from '@mui/material'

import Toolbar from '@mui/material/Toolbar'
import Button from '@mui/material/Button'
import SearchIcon from '@mui/icons-material/Search'

/* import CssBaseline from '@mui/material/CssBaseline' */
/* import Banner from '@/app/components/ui/Banner' */

const Header = ({ title }) => {
  return (
    <Toolbar>
      <Button size='small'>Subscribe</Button>
      <Typography component='h2' align='center' sx={{flex: 1}}>
        {title}
      </Typography>
      <IconButton>
        <SearchIcon />
      </IconButton>
      <Button variant='outlined' size='small'>Sign up</Button>
    </Toolbar>
  )
}

const data = [
  'Hackers Arise was developed solely to help those who are interested in a career in cyber security. We will have tutorials on all forms of hacking, digital forensics, Linux, information security and just about any subject related to cyber security.',
  'Who is Master OTW?',
  'OccupytheWeb is a cyber security and digital forensics consultant with over 20 years of experience. He was formerly a college professor of computer science. You can follow him on twitter at occupytheweb@three_cube or email him at occupytheweb@protonmail.com',
  'Master OTW is one of the world\'s most famous hackers.',
  'He is the author of \"Linux Basics for Hackers\" and \"Getting Started Becoming a Master Hacker\".',
  'OTW has trained hackers for all of the U.S. military branches, as well as the NSA, CIA and the U.S. Cyber Command. When the UK\'s Sputnik News wanted a hacker\'s opinion of Mark Zuckerberg\'s, founder of Facebook, testimony to the US Congress regarding Cambridge Analytica\'s data theft, they called OTW. His primary message was \"If the service is free, you are the product\". You can read and listen to the  interview in its entirety at the link below.',
]

export default function Home() {
  return (
    <Container maxWidth='lg'>      
      {/* <Header title='Hackers Arise' /> */}
      <main className=''>        
        {
          data.map((d, i) => (
            <div className='mb-4' key={i}>{d}</div>
          ))
        }
      </main>
    </Container>
  )
}