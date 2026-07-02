import { memo } from 'react'
import { Instagram, YouTube, MusicNote } from '@mui/icons-material'
import { Avatar, Box, Stack, Typography, IconButton } from '@mui/material'

const socialItems = [
  { 
    icon: MusicNote, 
    label: 'TikTok',
    url: 'https://www.tiktok.com/@pendhawa.class?_r=1&_t=ZS-96260X2liaa' 
  },
  { 
    icon: Instagram, 
    label: 'Instagram',
    url: 'https://www.instagram.com/pendhawa.official/' 
  },
  { 
    icon: YouTube, 
    label: 'YouTube',
    url: 'https://www.youtube.com/@officialPENDHAWAacc' 
  },
]

function Footer() {
  return (
    <Stack
      direction="column"
      spacing={2}
      alignItems="center" 
      justifyContent="center" 
      sx={{ 
        mt: 4, 
        py: 3, 
        borderTop: '1px solid', 
        borderColor: 'divider',
      }}
    >
      {/* Pembungkus Teks: Sekarang disetel 'center' untuk semua ukuran layar */}
      <Box sx={{ textAlign: 'center' }}> 
        <Typography variant="body2" sx={{ fontWeight: 600 }}>
          HAK CIPTA ©2026. PENDHAWA
        </Typography>
        <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mt: 0.5 }}>
          SEMUA HAK DILINDUNGI UNDANG-UNDANG.
        </Typography>
      </Box>

      {/* Pembungkus Ikon Sosial Media */}
      <Box 
        sx={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          gap: 0.5, // Menggantikan spacing pada Stack untuk keakuratan posisi
          width: '100%' 
        }}
      >
        {socialItems.map(({ icon: Icon, label, url }) => (
          <IconButton
            key={label}
            component="a"
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            sx={{
              p: 0.5,
              transition: 'transform 0.2s',
              '&:hover': {
                transform: 'scale(1.1)',
              }
            }}
          >
            <Avatar
              sx={{
                width: 36,
                height: 36,
                backgroundColor: 'primary.main',
                color: 'common.white',
                fontSize: '1.2rem',
              }}
            >
              <Icon fontSize="small" />
            </Avatar>
          </IconButton>
        ))}
      </Box>
    </Stack>
  )
}

export default memo(Footer)