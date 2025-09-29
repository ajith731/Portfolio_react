import React from 'react';
import './Home.css';
import { Button, Stack, Typography, Box } from '@mui/material';
import Card from 'react-bootstrap/Card';

function Home() {
  return (
    <div id="bg1">
      <Stack
        direction="row"
        spacing={4}
        alignItems="center"
        justifyContent="space-between"
        sx={{ padding: '40px' }}
      >
        {/* Left Side - Text */}
        <Box sx={{ flex: 1 }}>
          <Typography sx={{ color: 'white', fontSize: '48px', mb: 2 }}>
            Hi, I'm Ajith Dineshan
          </Typography>

          <Typography variant="h5" sx={{ color: 'white', mb: 4 }}>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Saepe error facilis est quibusdam laudantium sunt ea alias deleniti esse minus. Architecto enim soluta quisquam ea illum, vero deserunt dolorem corporis!
          </Typography>

          <Stack direction="row" spacing={2}>
          
           <Button
  variant="outlined"
  color="warning"
  href="https://github.com/yourusername"
  target="_blank"
  rel="noopener noreferrer"
>
GitHub</Button>

           <Button
  variant="outlined"
  color="warning"
  href="https://linkedin.com/in/yourusername"
  target="_blank"
  rel="noopener noreferrer"
>
  LinkedIn
</Button>

<Button
  variant="outlined"
  color="warning"
  href="https://twitter.com/yourusername"
  target="_blank"
  rel="noopener noreferrer"
>
  Twitter
</Button>

          </Stack>
        </Box>

        {/* Right Side - Image */}
        <Box sx={{ flex: 1,paddingTop:"100px" , paddingLeft:'100px', display: 'flex', justifyContent: 'center' }}>
          <Card style={{ width: '300px' }}>
            <Card.Img
              variant="top"
              width={200}
              src="https://i.pinimg.com/1200x/7b/15/b6/7b15b603711838f4d605c7664d590b77.jpg"
            />
            <Card.Body>
              <Button color="warning" variant="contained"  href="/zoro.pdf"
  download>Ressume</Button>
            </Card.Body>
          </Card>
        </Box>
      </Stack>
    </div>
  );
}

export default Home;
