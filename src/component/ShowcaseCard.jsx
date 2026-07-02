import { ArrowForwardRounded } from '@mui/icons-material'
import { Box, Button, Card, CardContent, CardMedia, Typography } from '@mui/material'
import heroImg from '../assets/hero.png'

export default function ShowcaseCard({ title, description, action }) {
  return (
    <Card
      elevation={0}
      sx={{
        height: '100%',
        borderRadius: 4,
        border: '1px solid',
        borderColor: 'divider',
        boxShadow: '0 12px 24px rgba(17, 24, 39, 0.08)',
        overflow: 'hidden',
      }}
    >
      <CardMedia
        component="div"
        sx={{
          height: 160,
          backgroundImage:
            'linear-gradient(135deg, rgba(30, 90, 168, 0.95), rgba(244, 180, 0, 0.85))',
          position: 'relative',
        }}
      >
        <Box
          component="img"
          src={heroImg}
          alt=""
          sx={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: 0.22,
          }}
        />
      </CardMedia>
      <CardContent sx={{ p: 2 }}>
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.75 }}>
          {title}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
          {description}
        </Typography>
        <Button size="small" endIcon={<ArrowForwardRounded />} sx={{ px: 0 }}>
          {action}
        </Button>
      </CardContent>
    </Card>
  )
}
