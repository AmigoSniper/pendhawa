import { Box, Container } from '@mui/material'
import { Outlet } from 'react-router-dom'
import Footer from '../component/Footer.jsx'
import Navbar from '../component/Navbar.jsx'

export default function MainLayout() {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: 'background.default',
      }}
    >
      <Box
        component="header"
        sx={{
          position: 'sticky',
          top: 0,
          zIndex: 10,
          backdropFilter: 'blur(16px)',
          backgroundColor: 'rgba(255,255,255,0.84)',
          borderBottom: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Container maxWidth="lg" sx={{ py: 2 }}>
          <Navbar />
        </Container>
      </Box>

      <Container component="main" maxWidth="lg" sx={{ flex: 1, py: { xs: 3, md: 5 } }}>
        <Outlet />
      </Container>

      <Container component="footer" maxWidth="lg">
        <Footer />
      </Container>
    </Box>
  )
}