import Toolbar from '@mui/material/Toolbar'
import Link from '@mui/material/Link'

const sections = [
    { title: 'Fundamentals', url: '/fundamentals' },
    { title: 'Linux', url: '/linux' },
    { title: 'Networking', url: '/networking' },
    { title: 'Wireless', url: '/wireless' },
    { title: 'Forensics', url: '/forensics' },
]

const Navbar = () => {
    return (
        <Toolbar component='nav' sx={{justifyContent: 'space-between' }}>
        {
            sections.map(section => (
                <Link 
                    key={section.title} 
                    href={section.url} 
                    sx={{ textDecoration: 'none' }}
                >
                    {section.title}
                </Link>
            ))
        }
        </Toolbar>
    )
}

export default Navbar