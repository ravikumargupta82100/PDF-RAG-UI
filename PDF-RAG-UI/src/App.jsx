import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { Header } from './assets/component/Header'
import Slidebar from './assets/component/Sildebar'

import { Routes, Route } from "react-router-dom";
import Dashboard from './assets/component/Dashboard'
import { UploadForm } from './assets/component/UploadForm'
import Chat from './assets/component/Chat'
import Box from "@mui/material/Box";



function App() {

  return (

    <Box sx={{ display: "flex", margin: "50px" }}>

      <Header />

      <Slidebar />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3
        }}
      >

        <Routes>

          <Route path="/" element={<Dashboard />} />

          <Route path="/upload" element={<UploadForm />} />

          <Route path="/chat" element={<Chat />} />

        </Routes>

      </Box>

    </Box>

  );
}

export default App;