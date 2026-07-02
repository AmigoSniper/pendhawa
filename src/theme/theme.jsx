import { createTheme, responsiveFontSizes } from '@mui/material/styles'

 const pendhawaPalette = {
	primary: '#F4B400',
	secondary: '#1E5AA8',
	background: '#F8F9FA',
	surface: '#FFFFFF',
	text: '#212121',
	outline: '#E0E0E0',
	muted: '#6B7280',
	soft: '#F3EFE4',
}

let theme = createTheme({
	palette: {
		mode: 'light',
		primary: {
			main: pendhawaPalette.primary,
			light: '#4C7FC6',
			dark: '#16447D',
			contrastText: '#FFFFFF',
		},
		secondary: {
			main: pendhawaPalette.secondary,
			light: '#F7C94F',
			dark: '#C98B00',
			contrastText: '#212121',
		},
		background: {
			default: pendhawaPalette.background,
			paper: pendhawaPalette.surface,
		},
		text: {
			primary: pendhawaPalette.text,
			secondary: pendhawaPalette.muted,
		},
		divider: pendhawaPalette.outline,
	},
	typography: {
		fontFamily: [
			'Inter',
			'Poppins',
			'system-ui',
			'-apple-system',
			'BlinkMacSystemFont',
			'Segoe UI',
			'sans-serif',
		].join(','),
		h1: {
			fontFamily: 'Poppins, Inter, sans-serif',
			fontWeight: 700,
			fontSize: '3rem',
			lineHeight: 1.15,
			letterSpacing: '-0.03em',
		},
		h2: {
			fontFamily: 'Poppins, Inter, sans-serif',
			fontWeight: 700,
			fontSize: '2.125rem',
			lineHeight: 1.2,
			letterSpacing: '-0.02em',
		},
		h3: {
			fontFamily: 'Poppins, Inter, sans-serif',
			fontWeight: 600,
			fontSize: '1.5rem',
			lineHeight: 1.25,
		},
		h4: {
			fontFamily: 'Poppins, Inter, sans-serif',
			fontWeight: 600,
			fontSize: '1.25rem',
			lineHeight: 1.3,
		},
		h5: {
			fontFamily: 'Poppins, Inter, sans-serif',
			fontWeight: 600,
			fontSize: '1.125rem',
			lineHeight: 1.35,
		},
		h6: {
			fontFamily: 'Poppins, Inter, sans-serif',
			fontWeight: 600,
			fontSize: '1rem',
			lineHeight: 1.4,
		},
		subtitle1: {
			fontWeight: 600,
			fontSize: '1rem',
			lineHeight: 1.5,
		},
		body1: {
			fontSize: '1rem',
			lineHeight: 1.6,
		},
		body2: {
			fontSize: '0.875rem',
			lineHeight: 1.5,
		},
		caption: {
			fontSize: '0.75rem',
			lineHeight: 1.4,
			color: pendhawaPalette.muted,
		},
		button: {
			fontFamily: 'Poppins, Inter, sans-serif',
			fontWeight: 600,
			textTransform: 'none',
		},
	},
	shape: {
		borderRadius: 16,
	},
	spacing: 8,
	shadows: [
		'none',
		'0px 2px 6px rgba(17, 24, 39, 0.05)',
		'0px 4px 12px rgba(17, 24, 39, 0.08)',
		'0px 8px 24px rgba(17, 24, 39, 0.10)',
		'0px 12px 30px rgba(17, 24, 39, 0.12)',
		'0px 16px 36px rgba(17, 24, 39, 0.14)',
		'0px 18px 42px rgba(17, 24, 39, 0.16)',
		'0px 20px 48px rgba(17, 24, 39, 0.18)',
		'0px 22px 52px rgba(17, 24, 39, 0.20)',
		'0px 24px 56px rgba(17, 24, 39, 0.22)',
		'0px 26px 60px rgba(17, 24, 39, 0.24)',
		'0px 28px 64px rgba(17, 24, 39, 0.26)',
		'0px 30px 68px rgba(17, 24, 39, 0.28)',
		'0px 32px 72px rgba(17, 24, 39, 0.30)',
		'0px 34px 76px rgba(17, 24, 39, 0.32)',
		'0px 36px 80px rgba(17, 24, 39, 0.34)',
		'0px 38px 84px rgba(17, 24, 39, 0.36)',
		'0px 40px 88px rgba(17, 24, 39, 0.38)',
		'0px 42px 92px rgba(17, 24, 39, 0.40)',
		'0px 44px 96px rgba(17, 24, 39, 0.42)',
		'0px 46px 100px rgba(17, 24, 39, 0.44)',
		'0px 48px 104px rgba(17, 24, 39, 0.46)',
		'0px 50px 108px rgba(17, 24, 39, 0.48)',
		'0px 52px 112px rgba(17, 24, 39, 0.50)',
	],
	components: {
		MuiCssBaseline: {
			styleOverrides: {
				html: {
					WebkitFontSmoothing: 'antialiased',
					MozOsxFontSmoothing: 'grayscale',
				},
				body: {
					backgroundImage:
						'radial-gradient(circle at top left, rgba(244, 180, 0, 0.12), transparent 30%), radial-gradient(circle at top right, rgba(30, 90, 168, 0.10), transparent 28%)',
					backgroundColor: pendhawaPalette.background,
				},
				'*': {
					boxSizing: 'border-box',
				},
				'::selection': {
					backgroundColor: 'rgba(30, 90, 168, 0.16)',
				},
				a: {
					color: pendhawaPalette.primary,
					textDecorationColor: 'rgba(30, 90, 168, 0.35)',
					textUnderlineOffset: '0.18em',
				},
			},
		},
		MuiButton: {
			defaultProps: {
				disableElevation: true,
			},
			styleOverrides: {
				root: {
					borderRadius: 999,
					paddingInline: 20,
					paddingBlock: 10,
					fontWeight: 600,
				},
				containedPrimary: {
					backgroundImage: 'linear-gradient(135deg, #1E5AA8 0%, #2E6AC0 100%)',
					'&:hover': {
						backgroundImage: 'linear-gradient(135deg, #16447D 0%, #255AA5 100%)',
					},
				},
				containedSecondary: {
					backgroundImage: 'linear-gradient(135deg, #F4B400 0%, #F0C341 100%)',
					color: '#212121',
					'&:hover': {
						backgroundImage: 'linear-gradient(135deg, #C98B00 0%, #DEAA14 100%)',
					},
				},
				outlined: {
					borderWidth: 1.5,
					borderColor: pendhawaPalette.primary,
					backgroundColor: '#FFFFFF',
				},
				text: {
					paddingInline: 12,
				},
			},
		},
		MuiPaper: {
			styleOverrides: {
				root: {
					backgroundImage: 'none',
					border: `1px solid ${pendhawaPalette.outline}`,
				},
				rounded: {
					borderRadius: 20,
				},
			},
		},
		MuiCard: {
			styleOverrides: {
				root: {
					borderRadius: 20,
					boxShadow: '0px 10px 24px rgba(17, 24, 39, 0.08)',
					border: `1px solid ${pendhawaPalette.outline}`,
				},
			},
		},
		MuiAppBar: {
			styleOverrides: {
				root: {
					backgroundColor: 'rgba(255, 255, 255, 0.9)',
					color: pendhawaPalette.text,
					backdropFilter: 'blur(14px)',
					borderBottom: `1px solid ${pendhawaPalette.outline}`,
				},
			},
		},
		MuiToolbar: {
			styleOverrides: {
				root: {
					minHeight: 72,
				},
			},
		},
		MuiTextField: {
			defaultProps: {
				variant: 'outlined',
				fullWidth: true,
			},
		},
		MuiOutlinedInput: {
			styleOverrides: {
				root: {
					borderRadius: 12,
					backgroundColor: '#FFFFFF',
					'& .MuiOutlinedInput-notchedOutline': {
						borderColor: pendhawaPalette.outline,
					},
					'&:hover .MuiOutlinedInput-notchedOutline': {
						borderColor: pendhawaPalette.primary,
					},
					'&.Mui-focused .MuiOutlinedInput-notchedOutline': {
						borderColor: pendhawaPalette.primary,
						borderWidth: 1.5,
					},
				},
			},
		},
		MuiInputLabel: {
			styleOverrides: {
				root: {
					fontWeight: 500,
				},
			},
		},
		MuiLink: {
			styleOverrides: {
				root: {
					fontWeight: 600,
					textDecorationThickness: '2px',
				},
			},
		},
	},
})

theme = responsiveFontSizes(theme, {
	factor: 2.25,
	breakpoints: ['sm', 'md', 'lg'],
})

export const pendhawaTheme = theme
export const pendhawaThemeTokens = pendhawaPalette

export default pendhawaTheme
