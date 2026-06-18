import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

const Footer = () => (
  <Box
    component="footer"
    sx={{
      mt: 'auto',
      py: 3,
      textAlign: 'center',
      borderTop: '1px solid',
      borderColor: 'rgba(0,0,0,0.06)',
    }}
  >
    <Typography variant="body2" color="text.secondary">
      Plates 
    </Typography>
  </Box>
);

export default Footer;
