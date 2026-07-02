import { Box, Typography } from '@mui/material'

export default function SwatchCard({ label, value, fg, bg }) {
  return (
    <Box
      sx={{
        borderRadius: 3,
        border: '1px solid',
        borderColor: 'divider',
        backgroundColor: bg,
        color: fg,
        minHeight: 70,
        px: 2,
        py: 1.5,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
      }}
    >
      <Box>
        <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
          {label}
        </Typography>
        <Typography variant="body2" sx={{ opacity: 0.95 }}>
          {value}
        </Typography>
      </Box>
    </Box>
  )
}
