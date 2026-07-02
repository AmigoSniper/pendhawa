import { Paper, Typography } from '@mui/material'

export default function TokenCard({ title, children, sx = {} }) {
  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 2, md: 3 },
        height: '100%',
        borderRadius: 5,
        border: '1px solid',
        borderColor: 'divider',
        boxShadow: '0 10px 30px rgba(17, 24, 39, 0.08)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',      
        justifyContent: 'center',  
        textAlign: 'center',       
        
        ...sx,
      }}
    >
      <Typography variant="h6" sx={{ mb: 2, fontWeight: 700 }}>
        {title}
      </Typography>
      {children}
    </Paper>
  )
}
