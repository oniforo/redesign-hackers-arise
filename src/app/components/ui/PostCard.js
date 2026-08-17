import Grid from '@mui/material/Grid'
/* import CardActionArea from '@mui/material/CardActionArea' */
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardMedia from '@mui/material/CardMedia'
import Typography from '@mui/material/Typography'
import Link from '@mui/material/Link'

const PostCard = ({ title, description, original_url }) => {
    return (
        <Grid item xs={12} md={6} className='flex'>
            {/* <CardActionArea component='a' href='#'> */}
                <Card sx={{display: 'flex', flexGrow: 1}}>
                    <CardContent className='flex flex-col grow'>
                        <Typography className='font-bold'>{title}</Typography>
                        {/* <Typography>{date || '[insert date]'}</Typography> */}
                        <Typography className='grow text-sm'>{description}</Typography>
                        <Link href={original_url || 'https://google.com'} sx={{fontSize: 14}}>Continue reading...</Link>
                    </CardContent>
                    <CardMedia
                        sx={{width: 160}}
                        component='img' image='/matrix.jpg' alt=''
                    />
                </Card>
            {/* </CardActionArea> */}
        </Grid>
    )
}

export default PostCard