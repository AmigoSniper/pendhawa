import {
  Diversity3Rounded,
  TheaterComedyRounded,
  VolunteerActivismRounded,
} from '@mui/icons-material'
import pendhawaPalette from '../theme/theme.jsx'
import { Box, Button, Divider, Stack, Typography } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'
import heroImg from '../assets/hero.png'
import ShowcaseCard from '../component/ShowcaseCard.jsx'
import TokenCard from '../component/TokenCard.jsx'
import { useEffect } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'
const featureItems = [
  {
    title: 'Donasi',
    description:
      'Mendukung kegiatan donasi untuk membantu pemberdayaan pendalangan anak-anak serta memastikan program terus berjalan.',
    cta: 'Donasi Sekarang',
    icon: VolunteerActivismRounded,
    href: '/donation',
  },
  {
    title: 'Pemberdayaan Anak SLB',
    description:
      'Membantu keterampilan dan kepercayaan diri anak-anak melalui pelatihan rutin dan pendampingan yang inklusif.',
    cta: 'Lihat Program',
    icon: Diversity3Rounded,
    href: '/pemberdayaan',
  },
  {
    title: 'Pelestarian Budaya',
    description:
      'Melestarikan nilai budaya wayang agar tetap relevan dan dekat dengan generasi muda masa kini.',
    cta: 'Pelajari Lebih Lanjut',
    icon: TheaterComedyRounded,
    href: '/pelestari',
  },
]

const galleryItems = [
  'Kegiatan Kelas',
  'Belajar Karakter',
  'Workshop Kreatif',
  'Pentas Wayang',
]

export default function HomePage() {
  useEffect(() => {
    AOS.init({
      duration: 1000, 
      once: true,     
      offset: 120,    
    })
  }, [])
  return (
    <Stack spacing={{ xs: 5, md: 7 }} sx={{ overflowX: 'hidden' }}>
      
      {/* SECTION HERO HERO BANNER */}
        <Box
        data-aos="fade-up"
      sx={{
        position: 'relative',
        height: { xs: 360, md: 520 }, 
        width: '100%',                
        borderRadius: 3,              
        overflow: 'hidden',
        display: 'grid', // 1. UBAH KE GRID: Menjamin isi di dalamnya bisa dipaksa ke tengah
        placeItems: 'center', // 2. FORCE CENTER: Menengahkan secara vertikal dan horizontal sekaligus
      }}
    >
      {/* Gambar Latar */}
      <Box
        component="img"
        src="/homepage.jpg" 
        alt="Pelatihan dalang wayang anak"
        sx={{ 
          width: '100%', 
          height: '100%', 
          objectFit: 'cover', 
          position: 'absolute', 
          inset: 0,
          zIndex: 0
        }}
      />
      
      {/* Overlay Gelap */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          zIndex: 1, 
          background: 'linear-gradient(180deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.45) 50%, rgba(0,0,0,0.65) 100%)',
        }}
      />
      
      {/* Konten Teks & Tombol */}
      <Stack
        spacing={2}
        sx={{ 
          position: 'relative', 
          zIndex: 2, 
          px: 3, 
          width: '100%',
          maxWidth: '600px', 
          margin: 'auto', 
          alignItems: 'center',
          textAlign: 'center'
        }}
      >
        <Typography
          sx={{
            color: 'primary.main', 
            fontFamily: "'Playfair Display', 'Georgia', serif", 
            fontWeight: 700,
            fontSize: { xs: '2.8rem', md: '5rem' },
            lineHeight: 1,
            textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
            display: 'block',
            width: '100%'
          }}
        >
          PENDHAWA
        </Typography>

        <Typography 
          sx={{ 
            color: 'common.white', 
            fontSize: { xs: '1.1rem', md: '1.7rem' }, 
            fontWeight: 400,
            fontFamily: "'Inter', 'Poppins', sans-serif",
            mb: 2,
            display: 'block',
            width: '100%'
          }}
        >
          Pelatihan Dalang Wayang Anak
        </Typography>

        {/* Barisan Tombol (Gunakan Box + Flex demi mematikan bug alignment) */}
        <Box data-aos="fade-up"
          sx={{ 
            display: 'flex', 
            direction: 'row',
            gap: 2, 
            justifyContent: 'center', 
            alignItems: 'center',
            width: '100%' 
          }}
        >
          <Button 
            component={RouterLink} 
            to="/donation" 
            variant="contained" 
            size="large"
            sx={{ 
              bgcolor: 'primary.main', 
              color: 'common.white',
              borderRadius: 8, 
              px: { xs: 3, md: 5 },
              py: 1,
              textTransform: 'none', 
              fontWeight: 500,
              fontSize: '1.05rem',
              '&:hover': { bgcolor: '#996F07' }
            }}
          >
            Donasi
          </Button>
          <Button
            component={RouterLink}
            to="/about"
            variant="outlined"
            size="large"
            sx={{ 
              color: 'common.white', 
              borderColor: 'common.white', 
              borderRadius: 8, 
              px: { xs: 3, md: 5 },
              py: 1,
              textTransform: 'none',
              fontWeight: 500,
              fontSize: '1.05rem',
              backgroundColor: 'rgba(255,255,255,0.08)', 
              '&:hover': { 
                borderColor: 'common.white', 
                bgcolor: 'rgba(255,255,255,0.2)' 
              } 
            }}
          >
            Pelajari
          </Button>
        </Box>
      </Stack>
    </Box>

      {/* SECTION APA ITU PENDHAWA */}
      <Box data-aos="fade-up"
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1.1fr 1fr' },
          gap: 3,
          alignItems: 'center',
        }}
      >
        <Box>
          <Typography
            sx={{
              color: 'primary.main',
              fontFamily: 'Poppins, Inter, sans-serif',
              fontWeight: 700,
              mb: 2,
              fontSize: { xs: '2rem', md: '2.6rem' },
            }}
          >
            Apa itu PENDHAWA
          </Typography>
          <Typography variant="body1" color="text.secondary">
            "PENDHAWA" Pemberdayaan dalang wayang anak yang dilakukan untuk mengembangkan minat dan bakat anak terutama anak-anak SLB sebagai sarana pelestarian budaya pedalangan jawa
          </Typography>
        </Box>
        <Box
          component="img"
          src="/icon.png" 
          alt="Kegiatan pendampingan PENDHAWA"
          sx={{ width: '100%', minHeight: { xs: 220, md: 320 }, objectFit: 'cover', borderRadius: 3 }}
        />
      </Box>

      <Divider />

      {/* SECTION FEATURE ITEMS */}
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, minmax(0, 1fr))' }, gap: 2 }}>
        {featureItems.map((item) => {
          const Icon = item.icon
          return (
            <TokenCard key={item.title} title="" sx={{ borderRadius: 3 }}>
              <Stack spacing={1.5} alignItems="center" textAlign="center" sx={{ mt: -1 }}>
               <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%' }}>
                <Icon sx={{ fontSize: 42, color: 'primary.main' }} />
                </Box>
                <Typography variant="h5" sx={{ fontWeight: 700 }}>
                  {item.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {item.description}
                </Typography>
                <Button component={RouterLink} to={item.href} variant="contained" color="primary" sx={{ mt: 0.5,'&:hover': { bgcolor: '#996F07' } }}>
                  {item.cta}
                </Button>
              </Stack>
            </TokenCard>
          )
        })}
      </Box>

    </Stack>
  )
}