import { useState } from 'react';
import { CircularProgress, Container, FormControl, InputLabel, TextField, Typography } from '@mui/material';
import Box from '@mui/material/Box';
import './App.css';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import Button from '@mui/material/Button';
import axios from 'axios';

function App() {
  const [emailContent, setEmailContent] = useState('');
  const [tone, setTone] = useState('');
  const [generatedReply, setGeneratedReply] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const handleSubmit = async () => {
    setLoading(true);
    setError('');
    try{
      const response=await axios.post("http://localhost:8080/api/email/generate",{emailContent,tone});   
      setGeneratedReply(typeof response.data==='string'?response.data:JSON.stringify(response.data));

    }catch(error){
      setError('Failed to generate email reply. Please try again.');
      console.error(error);
    }finally{
      setLoading(false);
    }
      
  };
  return (
    <Container maxWidth="md" sx={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
      <Typography
  variant="h3"
  sx={{
    fontFamily: "Space Grotesk, sans-serif",
    fontWeight: 700,
    textAlign: "center",
    color: "#82add9"
  }}
>
  Email Reply Generator
</Typography>
<Box sx={{mx:3}}>
  <TextField
    multiline
    rows={6}
    variant='outlined'
    label="Original Email Content"
    value={emailContent || ''}
    onChange={(e) => setEmailContent(e.target.value)}
    fullWidth
    sx={{mb:2}}
  />

<FormControl fullWidth sx={{mb:2}}>
  <InputLabel>Tone (Optional)</InputLabel>
  <Select
    value={tone || ''}
    label={"Tone (Optional)"}
    onChange={(e) => setTone(e.target.value)}
  >
    {/* <MenuItem value="">Select a tone</MenuItem> */}
    <MenuItem value="">None</MenuItem>
    <MenuItem value="professional">Professional</MenuItem>
    <MenuItem value="friendly">Friendly</MenuItem>
    <MenuItem value="formal">Formal</MenuItem>
  </Select>
</FormControl>
<Button
  variant='contained'
  onClick={handleSubmit}
  disabled={!emailContent||loading}
  fullWidth>
  {loading ?<CircularProgress size={24} /> : 'Generate Reply'}
</Button>
</Box>
{error && (
  <Typography
  color="error"
  sx={{
    mb:2
  }}
>
  {error}
</Typography>
)}
{generatedReply && (
  <Box sx={{mx:3, mt:2}}>
    <Typography variant="h6" sx={{mb:1}}>Generated Reply:</Typography>
    <TextField
      multiline
      rows={6}
      variant='outlined'
      value={generatedReply || ''}
      fullWidth
      InputProps={{
        readOnly: true,
      }}
    />
    <Button variant="contained" sx={{mt:2}} onClick={() => navigator.clipboard.writeText(generatedReply)}>
      Copy to Clipboard
    </Button>
  </Box>
)}
</Container>
);
}

export default App;