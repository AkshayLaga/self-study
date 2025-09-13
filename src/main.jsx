import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import {GoogleOAuthProvider} from "@react-oauth/google"
const CLIENT_ID = "380232461157-o23qrfu86cn1ioaj7ksgvdfiqshpp0n4.apps.googleusercontent.com"
createRoot(document.getElementById('root')).render(
    <BrowserRouter>
    <GoogleOAuthProvider clientId={CLIENT_ID}>
    <App />
    </GoogleOAuthProvider>
    </BrowserRouter>
)
