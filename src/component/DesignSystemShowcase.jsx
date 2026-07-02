import {
  ArrowForwardRounded,
  MailOutlineRounded,
} from '@mui/icons-material'
import {
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Chip,
  Container,
  Divider,
  FormControl,
  InputAdornment,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import heroImg from '../assets/hero.png'
import Footer from './Footer.jsx'
import Navbar from './Navbar.jsx'
import IconTile from './IconTile.jsx'
import ShowcaseCard from './ShowcaseCard.jsx'
import SwatchCard from './SwatchCard.jsx'
import TokenCard from './TokenCard.jsx'
import { buttons, colorSwatches, iconItems, programs, typographyScale } from './data.js'

export default function DesignSystemShowcase() {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        background:
          'radial-gradient(circle at top left, rgba(244, 180, 0, 0.16), transparent 26%), radial-gradient(circle at top right, rgba(30, 90, 168, 0.12), transparent 28%), linear-gradient(180deg, #FAF7EF 0%, #F8F9FA 100%)',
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
        <Container maxWidth="lg" sx={{ py: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2 }}>
          <Box>
            <Typography variant="h5" sx={{ fontWeight: 800, letterSpacing: '-0.04em', color: 'primary.main' }}>
              PENDHAWA
            </Typography>
            <Typography variant="caption" sx={{ display: 'block', mt: -0.5 }}>
              DESIGN SYSTEM
            </Typography>
          </Box>
          <Stack direction="row" spacing={3} sx={{ display: { xs: 'none', md: 'flex' } }}>
            {['Get Started', 'Typography', 'Colors', 'Components', 'Icons'].map((item) => (
              <Typography key={item} variant="body2" sx={{ fontWeight: 600, color: 'text.primary' }}>
                {item}
              </Typography>
            ))}
          </Stack>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }}>
        <Stack spacing={2} sx={{ mb: 4, maxWidth: 820 }}>
          <Typography variant="h1" sx={{ fontSize: { xs: '2.4rem', md: '3.6rem' }, lineHeight: 1.05 }}>
            PENDHAWA Design System
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 760 }}>
            A warm, inclusive UI kit for PENDHAWA that carries the palette, type scale, cards, forms, and navigation language into a single reusable component.
          </Typography>
          <Stack direction="row" spacing={1.5} sx={{ flexWrap: 'wrap' }}>
            <Button variant="contained" color="primary">
              Get Started
            </Button>
            <Button variant="outlined" color="primary">
              View Tokens
            </Button>
          </Stack>
        </Stack>

        <Stack spacing={3}>
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={3}>
            <TokenCard title="Typography Scale" sx={{ flex: 1 }}>
              <Stack spacing={1.75}>
                {typographyScale.map((item) => (
                  <Box key={item.label}>
                    <Typography
                      variant={item.variant}
                      sx={{
                        fontWeight: item.label === 'Caption' ? 500 : 700,
                        color: item.label === 'Caption' ? 'text.secondary' : 'primary.main',
                      }}
                    >
                      {item.label}: {item.size}
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                      {item.weight}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </TokenCard>

            <TokenCard title="Color Palette" sx={{ flex: 1 }}>
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))' },
                  gap: 1.5,
                }}
              >
                {colorSwatches.map((swatch) => (
                  <SwatchCard key={swatch.label} {...swatch} />
                ))}
              </Box>
            </TokenCard>
          </Stack>

          <TokenCard title="Base Components">
            <Stack spacing={4}>
              <Stack direction={{ xs: 'column', md: 'row' }} spacing={4}>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="h6" sx={{ mb: 1.5, fontWeight: 700 }}>
                    Buttons
                  </Typography>
                  <Stack spacing={1.5}>
                    {buttons.map((button) => (
                      <Box key={button.label}>
                        <Typography variant="body2" sx={{ mb: 0.75 }}>
                          {button.label}
                        </Typography>
                        <Button variant={button.variant} color={button.color} fullWidth>
                          {button.label}
                        </Button>
                      </Box>
                    ))}
                  </Stack>
                </Box>

                <Box sx={{ flex: 1.15 }}>
                  <Typography variant="h6" sx={{ mb: 1.5, fontWeight: 700 }}>
                    Cards
                  </Typography>
                  <Box
                    sx={{
                      display: 'grid',
                      gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))' },
                      gap: 2,
                    }}
                  >
                    {programs.map((program) => (
                      <ShowcaseCard
                        key={program.title}
                        title={program.title}
                        description={program.description}
                        action="Read More"
                      />
                    ))}
                  </Box>
                </Box>
              </Stack>

              <Divider />

              <Box>
                <Typography variant="h6" sx={{ mb: 1.5, fontWeight: 700 }}>
                  Form Fields
                </Typography>
                <Box
                  sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', md: 'repeat(2, minmax(0, 1fr))' },
                    gap: 2,
                  }}
                >
                  <TextField label="Full Name" placeholder="Enter your full name" />
                  <TextField
                    label="Email Address"
                    placeholder="name@example.com"
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <MailOutlineRounded fontSize="small" />
                        </InputAdornment>
                      ),
                    }}
                  />
                  <FormControl fullWidth>
                    <TextField select label="Subject" defaultValue="Select a subject">
                      <MenuItem value="Select a subject">Select a subject</MenuItem>
                      <MenuItem value="donation">Donation</MenuItem>
                      <MenuItem value="volunteer">Volunteer</MenuItem>
                      <MenuItem value="gallery">Gallery</MenuItem>
                    </TextField>
                  </FormControl>
                  <TextField label="Message" placeholder="Write your message here" multiline minRows={4} />
                </Box>
              </Box>
            </Stack>
          </TokenCard>

          <Stack direction={{ xs: 'column', md: 'row' }} spacing={3}>
            <TokenCard title="Navigation Bar" sx={{ flex: 1.35 }}>
              <Navbar />
            </TokenCard>

            <TokenCard title="Icons" sx={{ flex: 0.65 }}>
              <Stack direction="row" spacing={1.25} useFlexGap flexWrap="wrap">
                {iconItems.map((Icon) => (
                  <IconTile key={Icon.name} Icon={Icon} />
                ))}
              </Stack>
            </TokenCard>
          </Stack>

          <Stack direction={{ xs: 'column', md: 'row' }} spacing={3}>
            <TokenCard title="Program Gallery" sx={{ flex: 1 }}>
              <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
                <Box
                  sx={{
                    flex: 1,
                    borderRadius: 4,
                    overflow: 'hidden',
                    minHeight: 220,
                    position: 'relative',
                    backgroundImage:
                      'linear-gradient(135deg, rgba(30, 90, 168, 0.92), rgba(31, 41, 55, 0.86))',
                  }}
                >
                  <Box
                    component="img"
                    src="public/homepage.jpg"
                    alt="PENDHAWA hero"
                    sx={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.5 }}
                  />
                  <Box sx={{ position: 'absolute', inset: 0, p: 2, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <Chip label="Featured" color="secondary" sx={{ alignSelf: 'flex-start', fontWeight: 700 }} />
                    <Box>
                      <Typography variant="h5" sx={{ color: 'common.white', fontWeight: 800, mb: 0.5 }}>
                        Wayang, creative learning, and inclusion
                      </Typography>
                      <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.9)' }}>
                        A visual anchor for the design system built from the same warm language used in the screenshot.
                      </Typography>
                    </Box>
                  </Box>
                </Box>

                <Box sx={{ flex: 1, display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))' } }}>
                  {programs.map((program, index) => (
                    <Card key={program.title} elevation={0} sx={{ borderRadius: 4, border: '1px solid', borderColor: 'divider' }}>
                      <Box sx={{ height: 122, background: index === 0 ? 'linear-gradient(135deg, #1E5AA8, #4C7FC6)' : 'linear-gradient(135deg, #F4B400, #F7C94F)' }} />
                      <CardContent>
                        <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 0.75 }}>
                          {program.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {program.description}
                        </Typography>
                        <Button size="small" endIcon={<ArrowForwardRounded />} sx={{ mt: 1, px: 0 }}>
                          Explore
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </Box>
              </Stack>
            </TokenCard>
          </Stack>
        </Stack>

        <Footer />
      </Container>
    </Box>
  )
}