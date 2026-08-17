import { 
    Paper, Box, Grid, Typography
} from "@mui/material"

const Banner = ({ title, subtitle }) => {
    return (
        <Paper sx={{
            backgroundImage: `url('/matrix.png')`, 
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            color: '#fff',
            mb: 4,
        }}>
            <Box>
                <Grid container>
                    <Grid item md={6}>
                        <Box sx={{
                            position: 'relative',
                            p: {xs: 3, md: 6}, 
                            pr: {md: 0}
                        }}>
                            <Typography component='h1' variant='h3' >
                            {title}
                            </Typography>
                            <Typography variant='h5'>
                            {subtitle}
                            </Typography>
                            {/* <Link>Read more</Link> */}
                        </Box>
                    </Grid>
                </Grid>
            </Box>
        </Paper>
    )
}

export default Banner