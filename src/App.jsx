import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home.jsx';
import VideoRoom from './pages/VideoRoom.jsx';

const App = () => (
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/room/:roomID" element={<VideoRoom />} />
  </Routes>
);

export default App;
