import { memo, useState } from "react";
import {
  SearchRounded,
  MenuRounded,
} from "@mui/icons-material";

import {
  Paper,
  Stack,
  Typography,
  Box,
  IconButton,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
} from "@mui/material";

import { NavLink } from "react-router-dom";

const navItems = [
  { label: "Beranda", path: "/" },
  { label: "Donasi", path: "/donation" },
  { label: "Pemberdayaan Anak SLB", path: "/pemberdayaan" },
  { label: "Pelestarian Budaya", path: "/pelestari" },
  { label: "Tentang", path: "/about" },
];

function Navbar() {
  const [openDrawer, setOpenDrawer] = useState(false);

  return (
    <>
      <Paper
        elevation={0}
        sx={{
          px: { xs: 2, md: 3 },
          py: 1.5,
          borderRadius: 100,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          border: "1px solid",
          borderColor: "divider",
        }}
      >
        {/* Logo */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.5,
          }}
        >
          <Box
            component="img"
            src="/icon.png"
            alt="Pendhawa"
            sx={{
              width: 42,
              height: 42,
            }}
          />

          <Typography
            sx={{
              fontWeight: 800,
              fontSize: 24,
              color: "primary.main",
            }}
          >
            PENDHAWA
          </Typography>
        </Box>

        {/* Desktop Menu */}
        <Stack
          direction="row"
          spacing={4}
          alignItems="center"
          sx={{
            display: {
              xs: "none",
              md: "flex",
            },
          }}
        >
          {navItems.map((item) => (
            <Typography
              key={item.path}
              component={NavLink}
              to={item.path}
              sx={{
                display: "inline-flex",
                alignItems: "center",
                textDecoration: "none",
                color: "text.primary",
                fontWeight: 600,
                position: "relative",
                pb: 0.5,
                transition: ".25s",

                "&.active": {
                  color: "primary.main",
                },

                "&.active::after": {
                  content: '""',
                  position: "absolute",
                  left: 0,
                  right: 0,
                  bottom: 0,
                  height: 3,
                  borderRadius: 999,
                  backgroundColor: "primary.main",
                },

                "&:hover": {
                  color: "primary.main",
                },
              }}
            >
              {item.label}
            </Typography>
          ))}

          <IconButton>
            <SearchRounded />
          </IconButton>
        </Stack>

        {/* Mobile Hamburger */}
        <IconButton
          onClick={() => setOpenDrawer(true)}
          sx={{
            display: {
              xs: "flex",
              md: "none",
            },
          }}
        >
          <MenuRounded />
        </IconButton>
      </Paper>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={openDrawer}
        onClose={() => setOpenDrawer(false)}
      >
        <Box
          sx={{
            width: 280,
            p: 2,
          }}
        >
          <Typography
            sx={{
              fontWeight: 700,
              color: "primary.main",
              mb: 2,
            }}
          >
            PENDHAWA
          </Typography>

          <List>
            {navItems.map((item) => (
              <ListItemButton
                key={item.path}
                component={NavLink}
                to={item.path}
                onClick={() => setOpenDrawer(false)}
                sx={{
                  borderRadius: 2,
                  mb: 0.5,

                  "&.active": {
                    bgcolor: "primary.main",
                    color: "white",

                    "& .MuiListItemText-primary": {
                      fontWeight: 700,
                    },
                  },
                }}
              >
                <ListItemText primary={item.label} />
              </ListItemButton>
            ))}
          </List>

          <Box sx={{ mt: 2 }}>
            <IconButton>
              <SearchRounded />
            </IconButton>
          </Box>
        </Box>
      </Drawer>
    </>
  );
}

export default memo(Navbar);