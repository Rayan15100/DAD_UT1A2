
import React, { useState } from 'react'; 
import { Card, CardMedia, CardContent, Typography, CardActions, IconButton, Box } from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite'; 
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'; 

function Testimonio({ nombre, titulo, texto, imagen, alt }) {

  const [meGusta, setMeGusta] = useState(false);

  const handleLikeClick = () => {
    setMeGusta(!meGusta); 
  };

  return (
    <Card sx={{ display: 'flex', minHeight: 180 }}>
      
      <CardMedia
        component="img"
        sx={{ width: 180 }}
        image={imagen}
        alt={alt} 
      />

      <Box sx={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
        <CardContent sx={{ flex: '1 0 auto' }}>
          
          <Typography variant="h5" component="div">
            {nombre}
          </Typography>
          <Typography variant="subtitle1" color="text.secondary" gutterBottom>
            {titulo}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {texto}
          </Typography>
        </CardContent>

        <CardActions sx={{ pl: 1, pb: 1 }}>
          <IconButton 
            aria-label="me gusta" 
            onClick={handleLikeClick} 
          >
            
            { meGusta ? <FavoriteIcon color="error" /> : <FavoriteBorderIcon /> }

          </IconButton>
        </CardActions>
      </Box>
    </Card>
  );
}

export default Testimonio;