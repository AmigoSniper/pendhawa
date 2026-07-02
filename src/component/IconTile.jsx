import { Box } from '@mui/material'

export default function IconTile({ Icon }) {
  return (
    <Box
      sx={{
        width: 44,
        height: 44,
        borderRadius: 3,
        display: 'grid',
        placeItems: 'center',
        backgroundColor: 'rgba(30, 90, 168, 0.08)',
        color: 'primary.main',
      }}
    >
      <Icon fontSize="small" />
    </Box>
  )
}
