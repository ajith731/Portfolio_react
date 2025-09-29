import React from "react";
import { Container, Typography, Box, Divider } from "@mui/material";

function About() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#121212", // Dark background like Home page
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        py: 6,
        px: 2,
      }}
    >
      <Container maxWidth="md">
        {/* Title */}
        <Typography
          variant="h3"
          gutterBottom
          sx={{ fontWeight: "bold", color: "white", textAlign: "center", mb: 4 }}
        >
          About Me
        </Typography>

        {/* About Content */}
        <Typography
          variant="body1"
          sx={{ color: "white", mb: 4, lineHeight: 1.8, fontSize: "1.1rem" }}
        >
I am a recent <b>BCA graduate in Computer Applications</b>, currently pursuing <b>full-stack development</b>. Passionate about building efficient, scalable, and user-friendly applications, I aim to launch my career as a professional developer.
        </Typography>

        <Divider sx={{ backgroundColor: "white", my: 3 }} />

        {/* Education */}
        <Typography variant="h5" sx={{ fontWeight: "bold", color: "white", mb: 1 }}>
          Education
        </Typography>
        <Typography variant="body1" sx={{ color: "white", mb: 4 }}>
          Bachelors in Computer Applications
        </Typography>

        <Divider sx={{ backgroundColor: "white", my: 3 }} />

        {/* Career Goals */}
        <Typography variant="h5" sx={{ fontWeight: "bold", color: "white", mb: 1 }}>
          Career Goals
        </Typography>
        <Typography variant="body1" sx={{ color: "white" }}>
          To work as a <b>full-stack developer</b>, building scalable and efficient web applications while continuously learning modern technologies and contributing to impactful projects.
        </Typography>
      </Container>
    </Box>
  );
}

export default About;
