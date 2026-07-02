import {
  Diversity3Rounded,
  TheaterComedyRounded,
  VolunteerActivismRounded,
} from '@mui/icons-material'
import { Box, Button, Divider, Stack, Typography,Grid,Paper } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'

const galleryItems = [
  {
    id: 1,
    image: "/homepage.jpg",
    title: "Pelatihan Wayang",
  },
  {
    id: 2,
    image: "/donasi.jpg",
    title: "Kegiatan Donasi",
  },
  {
    id: 3,
    image: "/homepage.jpg",
    title: "Workshop",
  },
  {
    id: 4,
    image: "/donasi.jpg",
    title: "Pementasan",
  },
  {
    id: 5,
    image: "/homepage.jpg",
    title: "Pelatihan Anak",
  },
  {
    id: 6,
    image: "/donasi.jpg",
    title: "Budaya Jawa",
  },
];

export default function Donation() {
  return (
    <Stack spacing={5}>
      {/* Hero */}
      <Box
        sx={{
          position: "relative",
          width: "100%",
          height: { xs: 320, md: 480 },
          borderRadius: 3,
          overflow: "hidden",
          display: "grid",
          placeItems: "center",
        }}
      >
        {/* Background */}
        <Box
          component="img"
          src="/donasi.jpg"
          alt="Donasi Pendhawa"
          sx={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />

        {/* Overlay */}
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(0,0,0,.65), rgba(0,0,0,.45), rgba(0,0,0,.65))",
          }}
        />

        {/* Title */}
        <Stack
          spacing={2}
          alignItems="center"
          textAlign="center"
          sx={{
            position: "relative",
            zIndex: 2,
            px: 3,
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
          Donasi
        </Typography>
        </Stack>
      </Box>

      {/* Content */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          px: 2,
        }}
      >
        <Typography
          variant="h4"
          color="text.secondary"
          textAlign="center"
          sx={{
            maxWidth: 900,
          }}
        >
          PENDHAWA merupakan program pemberdayaan dalang wayang anak yang
          bertujuan mengembangkan minat dan bakat anak, khususnya anak-anak
          SLB, sebagai sarana pelestarian budaya pedalangan Jawa. Dukungan
          Anda akan membantu keberlangsungan kegiatan pelatihan, penyediaan
          perlengkapan, serta pengembangan program bagi lebih banyak anak.
        </Typography>
      </Box>
      {/* Gallery */}
        <Stack spacing={3}>
          <Typography
            variant="h2"
            color="primary.main"
            textAlign="center"
          >
            Gallery Kegiatan
          </Typography>

          <Grid container spacing={3}>
            {galleryItems.map((item) => (
              <Grid key={item.id} size={{ xs: 12, sm: 6, md: 4 }}>
                <Paper
                  elevation={0}
                  sx={{
                    overflow: "hidden",
                    borderRadius: 4,
                    cursor: "pointer",
                    transition: ".3s",

                    "&:hover": {
                      transform: "translateY(-6px)",
                      boxShadow: 6,
                    },
                  }}
                >
                  <Box
                    component="img"
                    src={item.image}
                    alt={item.title}
                    sx={{
                      width: "100%",
                      height: 250,
                      objectFit: "cover",
                      transition: ".35s",

                      "&:hover": {
                        transform: "scale(1.08)",
                      },
                    }}
                  />
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Stack>
    </Stack>
  );
}