import { useState } from 'react'
import BottomNav from './layout/BottomNav'
import ChatPage from './pages/ChatPage'
import CommunityPage from './pages/CommunityPage'
import HomePage from './pages/HomePage'
import MapPage from './pages/MapPage'
import MyPage from './pages/MyPage'

export default function App() {
  const [tab, setTab] = useState('home')

  const pages = {
    home: HomePage,
    community: CommunityPage,
    map: MapPage,
    chat: ChatPage,
    mypage: MyPage,
  }

  const CurrentPage = pages[tab]

  return (
      <div
          style={{
            maxWidth: '430px',
            width: '100%',
            margin: '0 auto',
            minHeight: '100vh',
            backgroundColor: '#1a1a1a',
            position: 'relative',
            overflowX: 'hidden',
          }}
      >
        <div
            style={{
              paddingBottom: tab === 'map' ? 0 : '65px',
              height: '100vh',
              overflowY: tab === 'map' ? 'hidden' : 'auto',
            }}
        >
          <CurrentPage />
        </div>

        <BottomNav active={tab} setActive={setTab} />
      </div>
  )
}