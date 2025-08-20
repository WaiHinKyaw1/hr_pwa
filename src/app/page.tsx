"use client"

import { Box, Button, Typography } from "@mui/material"
import { signOut } from "next-auth/react"

const HomePage = () => {
  return (
    <Box
      sx={{
        height: "100vh",
        backgroundColor: "#f5f5f5",
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: 2,
          backgroundColor: "white",
          boxShadow: 1,
        }}
      >
        <Typography variant="h6">
          Attendance
        </Typography>

        <Button variant="contained" color="secondary" size="large" onClick={() => signOut({ callbackUrl: "/login" })}>
          Logout
        </Button>
      </Box>

      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "80vh",
        }}
      >
        <Typography variant="h3" component="h1" sx={{ fontWeight: "bold" }}>
          My Project
        </Typography>
      </Box>
    </Box>
  )
}

export default HomePage
