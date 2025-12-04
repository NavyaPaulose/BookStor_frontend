import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { GoogleOAuthProvider } from '@react-oauth/google';
import ContexShare from './context/ContexShare.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
 <GoogleOAuthProvider clientId='618077000986-un4q0loap5opevnga2imqekvbhuku8p2.apps.googleusercontent.com'>

  
   <ContexShare> 
    <App />
    </ContexShare>


    </GoogleOAuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
