
import React from 'react';
import Testimonio from './components/testimonio'; 
import { Container, Typography, Box } from '@mui/material';

const testimoniosData = [
  {
    id: 1,
    nombre: 'Carla Marrero',
    titulo: 'Ingeniera en Softgen',
    texto: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque non molestie nunc. Curabitur viverra malesuada placerat.',
    imagen: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg',
    alt: 'Foto de perfil de Carla Marrero sonriendo con fondo desenfocado' 
  },
  {
    id: 2,
    nombre: 'Shane Warren',
    titulo: 'Desarrollador en TechCorp',
    texto: 'Etiam pellentesque nisi et dui mattis, accumsan rutrum felis laoreet. Nulla facilisi. Suspendisse vitae consectetur magna.',
    imagen: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg',
    alt: 'Hombre con barba y camisa de botones mirando seriamente a la cámara'
  },
  {
    id: 3,
    nombre: 'Emma Johnson',
    titulo: 'Fotógrafa Freelance',
    texto: 'Suspendisse vitae consectetur magna. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.',
    imagen: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg',
    alt: 'Mujer con sombrero sosteniendo una cámara fotográfica en un balcón'
  }
];

function App() {
  return (
    <Container maxWidth="md" sx={{ paddingY: 4 }}>
      
      <Typography variant="h2" component="h1" align="center" gutterBottom>
        Testimonios de nuestros usuarios
      </Typography>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4, marginTop: 4 }}>
        {
          testimoniosData.map((testimonio) => (
            <Testimonio
              key={testimonio.id} 
              nombre={testimonio.nombre}
              titulo={testimonio.titulo}
              texto={testimonio.texto}
              imagen={testimonio.imagen}
              alt={testimonio.alt}
            />
          ))
        }
      </Box>

    </Container>
  );
}

export default App;