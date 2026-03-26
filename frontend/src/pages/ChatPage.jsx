import { useEffect, useState } from 'react'
import { getChats } from '../apis/mockApi'
import Chip from '../components/common/Chip'
import Hdr from '../components/common/Hdr'
import IconBtn from '../components/common/IconBtn'
import ChatItem from '../components/chat/ChatItem'
import ChatRoomPage from '../pages/ChatRoomPage'           // ← 추가
import { BellIcon, SettingsIcon } from '../components/icons/Icons'
import { chatTabs } from '../utils/constants'

export default function ChatPage() {
    const [filter, setFilter] = useState('전체')
    const [chats, setChats] = useState([])
    const [selectedChat, setSelectedChat] = useState(null) // ← 추가

    useEffect(() => {
        getChats().then(setChats)
    }, [])

    return (
        <>
            <div className="page-enter">
                <Hdr
                    right={
                        <>
                            <IconBtn badge><BellIcon /></IconBtn>
                            <IconBtn><SettingsIcon /></IconBtn>
                        </>
                    }
                >
                    <h1 style={{ color: '#f0f0f0', fontSize: '20px', fontWeight: '700' }}>채팅</h1>
                </Hdr>

                <div style={{ display: 'flex', gap: '8px', padding: '12px 16px', overflowX: 'auto', borderBottom: '1px solid #2a2a2a', alignItems: 'center' }}>
                    <button style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer', flexShrink: 0, padding: '4px' }}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="4" y1="6" x2="20" y2="6" />
                            <line x1="8" y1="12" x2="16" y2="12" />
                            <line x1="12" y1="18" x2="12" y2="18" />
                        </svg>
                    </button>

                    {chatTabs.map((tab) => (
                        <Chip
                            key={tab}
                            label={tab}
                            active={filter === tab}
                            onClick={() => setFilter(tab)}
                        />
                    ))}
                </div>

                {chats.map((chat) => (
                    <ChatItem
                        key={chat.id}
                        chat={chat}
                        onClick={() => setSelectedChat(chat)} // ← 추가
                    />
                ))}
            </div>

            {selectedChat && (
                <ChatRoomPage
                    chat={selectedChat}
                    onBack={() => setSelectedChat(null)}
                />
            )}
        </>
    )
}