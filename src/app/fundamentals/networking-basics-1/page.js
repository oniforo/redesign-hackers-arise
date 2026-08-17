import Container from '@mui/material/Container'
import Divider from '@mui/material/Divider'
import Grid from '@mui/material/Grid'
import Link from '@mui/material/Link'
import Typography from '@mui/material/Typography'

export const metadata = {
    title: "Networking Basics for Hackers, pt. 1",
    description: "My own take on networking basics to make certain that everyone here has these basic skills down, which I consider foundation skills for hacking.",
    openGraph: {
        title: "Networking Basics for Hackers, pt. 1",
        description: "My own take on networking basics to make certain that everyone here has these basic skills down, which I consider foundation skills for hacking."
    }
}

const Highlight = ({ children }) => {
    return (
        <mark className='px-2 text-white bg-green-600 rounded-md py-0.5'>
            {children}
        </mark>
    )
}

const Port = ({ number, name }) => {
    return (
        <div className='px-2 py-1 flex border rounded-full m-1'>
            <div className='font-semibold mr-2'>{number}</div>
            <div className='grow'>{name}</div>
        </div>
    )
}

const ports = [
    { number: 20, name: 'FTP' },
    { number: 21, name: 'FTP' },
    { number: 22, name: 'SSH' },
    { number: 23, name: 'Telnet' },
    { number: 25, name: 'SMTP' },
    { number: 53, name: 'DNS' },
    { number: 69, name: 'TFTP' },
    { number: 80, name: 'HTTP' },
    { number: 88, name: 'Kerberos' },
    { number: 110, name: 'POP3' },
    { number: 123, name: 'NTP' },
    { number: 135, name: 'Microsoft\'s RPC' },
    { number: '137-139', name: 'Microsoft\'s NetBIOS' },
    { number: 143, name: 'IMAP' },
    { number: 161, name: 'SNMP' },
    { number: 389, name: 'LDAP' },
    { number: 443, name: 'HTTPs' },
    { number: 445, name: 'SMB' },
    { number: 500, name: 'IKE' },
    { number: 514, name: 'syslog' },
    { number: 3389, name: 'RDP' }
]

const Tooltip = ({ children }) => {
    return (
        <mark className='border px-1.5 rounded-md bg-slate-200 text-slate-600'>
            {children}
        </mark>
    )
}

const BlogPost = () => {
    return (
        <Container maxWidth='lg'>
            <Grid container spacing={5} sx={{mt: 3}}>
                
                {/* Blog Post */}
                <Grid item xs={12} md={9} sx={{textAlign: 'justify'}}>
                    <Typography variant='h5' gutterBottom id='title'>{metadata.title}</Typography>
                    <Divider sx={{mb:.5}}/>

                    <div className='mb-2 select-none'>
                        <span className='border rounded-full px-2 py-0.5 mr-1 text-sm'>networking</span>
                        <span className='border rounded-full px-2 py-0.5 mr-1 text-sm'>basics</span>
                    </div>

                    {/* Content */}
                    <Typography paragraph>
                    With our dramatic growth over the last year, we have added many new aspiring hackers who are still lacking in the basics of network and networking. In addition, with the new <Link href='https://www.hackers-arise.com/post/2016/08/26/How-To-Study-for-the-Certified-Whitehat-Hacker-Associate-CWA-Exam'>White Hat Certifications</Link>, the exam requires some basic networking skills and knowledge to pass.
                    </Typography>
                    <Typography paragraph>
                    As a result, I decided to offer my own take on networking basics to make certain that everyone here has these basic skills down, which I consider foundation skills for hacking. In reality, without basic <Link href='/networking'>networking</Link> and <Link href='/linux'>Linux</Link> skills, becoming a master hacker will certainly remain beyond your reach.
                    </Typography>
                    <Typography paragraph>
                    I will attempt to address at least one basic networking skill in each of these tutorials. In this one, I want to address some of the basics of <Highlight>IP addresses, NAT, DHCP, and ports.</Highlight>
                    </Typography>
                    <Typography variant='h6' gutterBottom id='ip-addresses'>
                    IP Addresses
                    </Typography>
                    <Typography paragraph>
                    {`IP addresses makes the world go 'round. Or, at least, enable us to email, Skype, and navigate the web. It's almost as important as the world going around! Each digital device is assigned an IP address, and this is what enables us to communicate and connect with it. Imagine an IP address as similar to your house address. Without that address, no one could find you and send you snail mail.`}
                    </Typography>
                    
                    <Typography paragraph>
                    The IP address system we are presently using is known as IP version 4, or IPv4. It is made up of 32 bits of four octets, or four groups of 8 bits. For instance, <code>192.168.1.101</code>. Each of the numbers between the periods is the decimal equivalent of 8 bits. This means that we calculate the base 2 number that computers use represented by the 8 bits and convert them to decimal numbers that humans are more accustomed to working with (see the diagram below). Each one of the octets is capable of representing numbers within the range 2<sup>8</sup> - 0 through 255.
                    </Typography>

                    <Typography variant='h6' gutterBottom id='classes-of-ip-addresses'>
                    Classes of IP Addresses
                    </Typography>
                    <Typography paragraph>
                    IP addresses are generally put into three classes, and the ranges are:
                    </Typography>
                    {/* <Typography paragraph> */}
                    <ul className='ml-8 mb-4'>
                        <li>Class A<span className='ml-4 font-mono whitespace-pre'>  0.0.0.0 to 127.255.255.255</span></li>
                        <li>Class B<span className='ml-4 font-mono'>128.0.0.0 to 191.255.255.255</span></li>
                        <li>Class C<span className='ml-4 font-mono'>192.0.0.0 to 255.255.255.255</span></li>
                    </ul>
                    {/* </Typography> */}
                    
                    <Typography  variant='h6' gutterBottom id='public-vs-private-ip-addresses'>
                    Public vs. Private IP Addresses
                    </Typography>
                    <Typography paragraph>
                    {`It's important to note that our IP address system has its limitations. The biggest limitation is that there are not enough IP addresses to cover all of the devices that need to connect to the internet. The IPv4 system that we are working with now has only 4.3 billion IP addresses. With 7.3 billion people on the planet and far more devices, that certainly is not enough.`}
                    </Typography>
                    <Typography paragraph>
                    {`As a result, a system was developed to reuse a group of IP addresses to be used within a LAN — and are not usable over the internet. These addresses can be used over and over again within each local area network, but not over the internet, thereby conserving the number of IP addresses necessary to keep the world going 'round.`}
                    </Typography>
                    <Typography paragraph>
                    These private addresses include:
                    </Typography>
                    {/* <Typography paragraph> */}
                    <ul className='ml-4 mb-4'>
                        <li><span className='ml-4 font-mono whitespace-pre'>192.168.0.0 to 192.168.255.255</span></li>
                        <li><span className='ml-4 font-mono whitespace-pre'> 172.16.0.0 to  172.16.255.255</span></li>
                        <li><span className='ml-4 font-mono whitespace-pre'>   10.0.0.0 to  10.255.255.255</span></li>
                    </ul>
                    {/* </Typography> */}
                    <Typography paragraph>
                    You have probably seen the private IP addresses beginning with <code>192.168.xxx.xxx</code> or <code>10.xxx.xxx.xxx</code> on your Kali system when you type <code>ifconfig</code>. This is your private IP that is only usable on the local area network. To communicate over the internet, it must be translated to a public IP by a <Link href='#nat'>NAT device</Link>.
                    </Typography>                    
                    <Typography  variant='h6' gutterBottom id='dhcp'>
                    DHCP
                    </Typography>
                    <Typography paragraph>
                    {`Dynamic Host Configuration Protocol (DHCP) assigns IP addresses dynamically. This means that you do not have the same IP address all of the time. Most of the time, these IP address assignments are on a local area network. Remember, on LANs we use private IP addresses. When each device is connected to the LAN, it must request an IP address. That device sends that request to the DHCP server that then assigns an IP address to that system for a fixed length of time known as a "lease."`}
                    </Typography>
                    <Typography paragraph>
                    Each time you connect to the LAN, you are likely to receive a different (dynamic) IP address, but usually in the same range. For instance, <code>192.168.0.0/16</code>.
                    </Typography>

                    <Typography  variant='h6' gutterBottom id='nat'>
                    NAT
                    </Typography>
                    <Typography paragraph>
                    {`Network Address Translation (NAT) is protocol whereby internal private IP addresses are "translated" to an external public IP address that can be routed through the internet to its destination. Remember, private IP addresses of the systems inside the LAN cannot use their IP addresses on the internet because they are not unique (every LAN uses basically the same IP addresses inside their network).`}
                    </Typography>
                    <Typography paragraph>
                    {`The NAT device accepts requests to traverse the internet from an internal machine. It then records that machine's IP address in a table and converts the IP address to the external IP address of the router. When the packet returns from its destination, the NAT device looks into its saved table of the original request and forwards on the packet to the internal IP address of the system that made the original request within the LAN. When working properly, the individual systems and users don't even realize this translation is taking place.`}
                    </Typography>
                    <Typography paragraph>
                    For instance, the diagram above shows two phones with private IP addresses behind a device that is serving as both a NAT device and a router (not uncommon). The devices use their private IP addresses within the LAN, but when they want to communicate over the internet, the NAT device translates it to one of the public IP addresses that are unique on the internet. In this way, the routers along the way know exactly where to send the packets.
                    </Typography>
                    <Typography  variant='h6' gutterBottom id='ports'>
                    Ports
                    </Typography>
                    <Typography paragraph>
                    Ports are a kind of sub-address. The IP address is the primary address and the port is the sub-address. Using a well-worn, but effective metaphor, think of the IP address as the street address of a building and then the port as the apartment number. I need the street address to get to the right building, but I need the apartment address to find who I am looking for. This is the same with ports. The IP address gets us to right machine, but the port takes us to correct service, say HTTP on port 80.
                    </Typography>
                    <Typography paragraph>
                    There are 2<sup>16</sup> or 65,536 ports. The first 1,024 are generally referred to as the {'"common ports"'}. People obviously {"don't"} remember all 65,536 ports (unless they are a savant), or even the 1,024 most common ports. As a hacker, security engineer, and/or network engineer, though, there are a few ports that you should know by heart:
                    </Typography>
                    {/* <Typography paragraph>  */}                   
                    <div className='flex flex-wrap mb-4'>
                    {
                        ports.map((port, i) => (
                            <Port key={i} {...port} />
                        ))
                    }
                    {/* </Typography> */}
                    </div>
                    <Typography paragraph>
                    We can use a tool such as <code>nmap</code> to see what ports are open on a system. In this way, the security engineer or the hacker can see what ports are open and the services running on the target system.
                    </Typography>
                    
                </Grid>
                
                {/* Sidebar */}
                <Grid item xs={12} md={3} className='sticky top-0 h-fit'>
                    <Typography>Contents</Typography>
                    <Link display='block' href='#title'>Networking Basics, pt. 1</Link>
                    <Link display='block' href='#ip-addresses' sx={{ml: 2}}>IP Addresses</Link>
                    <Link display='block' href='#classes-of-ip-addresses' sx={{ml: 2}}>Classes of IP Addresses</Link>
                    <Link display='block' href='#public-vs-private-ip-addresses' sx={{ml: 2}}>Public vs. Private IP Addresses</Link>
                    <Link display='block' href='#dhcp' sx={{ml: 2}}>DHCP</Link>
                    <Link display='block' href='#nat' sx={{ml: 2}}>NAT</Link>
                    <Link display='block' href='#ports' sx={{ml: 2}}>Ports</Link>
                    
                    <div className='mt-4'>[add books]</div>
                    <div>[add original article]</div>
                </Grid>
            </Grid>
        </Container>
    )
}

export default BlogPost