import './globals.css'
import { Inter } from 'next/font/google'

import Container from '@mui/material/Container'
import Navbar from '@/app/components/common/Navbar'

const inter = Inter({ subsets: ['latin'] })

import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';

export const metadata = {
  title: 'Hackers Arise',
  description: 'Hackers Arise was developed solely to help those who are interested in a career in cyber security.',
  openGraph: {
    title: 'Hackers Arise',
    description: 'Hackers Arise was developed solely to help those who are interested in a career in cyber security.',
    images: [
      {
        url: "/card.png",
        width: 800,
        height: 450
      }
    ]
  }
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Container>
          <Navbar />
          {children}
        </Container>
      </body>
    </html>
  )
}
