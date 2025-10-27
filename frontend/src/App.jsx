import './App.css'
import { Routes, Route } from 'react-router'
import { Homepage } from './pages/Homepage';
import TeleverserPage from './pages/TeleverserPage';
import AudioUploader from './pages/AudioUploader';
import { MontagePage } from './pages/MontagePage';
import { PageAccueil } from './pages/PageAccueil';
import { MyMusics } from './pages/MyMusics';
import LyricsPlayer from "./components/LyricsPlayer";
import { AlbumsList } from './pages/AlbumsList';
import { Artists } from './pages/Artists';



function App() {
  return (
    <Routes>
      <Route index element={<Homepage />} />
      <Route path="homepage" element={<Homepage />} />
      <Route path="televerser-page" element={<TeleverserPage />} />
      <Route path="montage-page" element={<MontagePage />} />
      <Route path="accueil" element={<PageAccueil />} />
      <Route path="my-musics" element={<MyMusics />} />
      <Route path="audio-upload" element={<AudioUploader />} />
      <Route path="lyrics-player" element={<LyricsPlayer audioSrc="../audio/hira2.mp3" lrcFile="../audio/hira1.lrc" />} />
      <Route path="albums-list" element={<AlbumsList />} />
      <Route path="artists" element={<Artists />} />
    </Routes>
  )
}

export default App
