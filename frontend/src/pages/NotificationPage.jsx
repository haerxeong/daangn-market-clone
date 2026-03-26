import { useState } from 'react'

const notifications = [
    {
        id: 1,
        type: 'price_drop_viewed',
        icon: 'arrow_down',
        title: '조회 물품 할인',
        timeAgo: '21시간 전',
        message: '최근 본 "스케이트보드"의 가격이 10,000원에서 7,000원으로 떨어졌어요.',
        highlight: '가격 내림 3,000원 ↓',
        extra: '3건 더보기',
        image: 'https://images.unsplash.com/photo-1547447134-cd3f5c716030?w=80&h=80&fit=crop',
        read: false,
    },
    {
        id: 2,
        type: 'recommend',
        icon: 'thumb_up',
        title: '추천 컨텐츠',
        timeAgo: '5일 전',
        message: '362112님을 위한 (2,890,000원) 제네렉 8330A 1조+GLM포함 풀박스+스탠드(9개월 사용)',
        image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=80&h=80&fit=crop',
        read: false,
    },
    {
        id: 3,
        type: 'map_event',
        icon: 'pin',
        title: '동네지도 이벤트',
        timeAgo: '10일 전',
        message: '지금 배스킨라빈스 선착순 할인 시작!',
        read: false,
    },
    {
        id: 4,
        type: 'feedback_banner',
        isBanner: true,
    },
    {
        id: 5,
        type: 'price_drop_wish',
        icon: 'heart',
        title: '관심 물품 할인',
        timeAgo: '18일 전',
        message: '찐찌감튀님이 "디키즈 874" 가격을 29,000원에서 28,000원으로 할인했어요.',
        highlight: '가격 내림 1,000원 ↓',
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=80&h=80&fit=crop',
        read: true,
    },
    {
        id: 6,
        type: 'wish_item',
        icon: 'heart',
        title: '관심 물품',
        timeAgo: '19일 전',
        message: '"회색 동물 인형 필통" 에 구매하고 싶은 가격을 제안해보세요. 판매자가 동의하면 바로 채팅이 와요.',
        read: true,
    },
    {
        id: 7,
        type: 'ledger',
        icon: 'ledger',
        title: '중고거래 가계부',
        timeAgo: '24일 전',
        read: true,
    },
]

const iconMap = {
    arrow_down: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ff7043" strokeWidth="2.5" strokeLinecap="round">
            <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
    ),
    thumb_up: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="#ff7043">
            <path d="M14 9V5a3 3 0 00-3-3l-4 9v11h11.28a2 2 0 002-1.7l1.38-9a2 2 0 00-2-2.3H14zM7 22H4a2 2 0 01-2-2v-7a2 2 0 012-2h3" />
        </svg>
    ),
    pin: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="#ff7043">
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
        </svg>
    ),
    heart: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="#ff7043">
            <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
        </svg>
    ),
    ledger: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ff7043" strokeWidth="2">
            <rect x="5" y="2" width="14" height="20" rx="2" />
            <line x1="9" y1="8" x2="15" y2="8" />
            <line x1="9" y1="12" x2="15" y2="12" />
            <line x1="9" y1="16" x2="13" y2="16" />
        </svg>
    ),
}

export default function NotificationPage({ onBack }) {
    const [activeTab, setActiveTab] = useState('활동')
    const [items, setItems] = useState(notifications)

    const dismiss = (id, e) => {
        e.stopPropagation()
        setItems(prev => prev.filter(n => n.id !== id))
    }

    return (
        <div style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: '#1a1a1a',
            zIndex: 200,
            display: 'flex',
            flexDirection: 'column',
            maxWidth: '430px',
            margin: '0 auto',
            animation: 'slideIn 0.22s ease',
        }}>
            <style>{`
                @keyframes slideIn {
                    from { opacity:0; transform:translateX(20px); }
                    to   { opacity:1; transform:translateX(0); }
                }
                .notif-item:active { background: #222; }
            `}</style>

            {/* Header */}
            <div style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '14px 16px', borderBottom: '1px solid #2a2a2a',
            }}>
                <button onClick={onBack} style={{ background:'none', border:'none', color:'#f0f0f0', cursor:'pointer', padding:'4px' }}>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                        <path d="M15 18l-6-6 6-6" />
                    </svg>
                </button>
                <h1 style={{ color:'#f0f0f0', fontSize:'17px', fontWeight:'700', margin:0 }}>알림</h1>
                <div style={{ display:'flex', gap:'4px' }}>
                    <button style={{ background:'none', border:'none', color:'#f0f0f0', cursor:'pointer', padding:'8px' }}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                            <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4h6v2"/>
                        </svg>
                    </button>
                    <button style={{ background:'none', border:'none', color:'#f0f0f0', cursor:'pointer', padding:'8px' }}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                            <circle cx="12" cy="12" r="3"/>
                            <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/>
                        </svg>
                    </button>
                </div>
            </div>

            {/* Tabs */}
            <div style={{ display:'flex', borderBottom:'1px solid #2a2a2a' }}>
                {['활동', '새 글'].map(tab => (
                    <button key={tab} onClick={() => setActiveTab(tab)} style={{
                        flex:1, padding:'14px', background:'none', border:'none',
                        fontFamily:'inherit', fontSize:'15px',
                        fontWeight: activeTab===tab ? '700' : '400',
                        color: activeTab===tab ? '#f0f0f0' : '#888',
                        borderBottom: activeTab===tab ? '2px solid #f0f0f0' : '2px solid transparent',
                        cursor:'pointer',
                    }}>{tab}</button>
                ))}
            </div>

            {/* Notification List */}
            <div style={{ flex:1, overflowY:'auto' }}>
                {items.map(item => {
                    if (item.isBanner) {
                        return (
                            <div key={item.id} style={{
                                margin:'8px 16px',
                                backgroundColor: '#252525',
                                borderRadius: '12px',
                                padding: '14px 16px',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '12px',
                                cursor: 'pointer',
                            }}>
                                <div style={{
                                    width:'36px', height:'36px', borderRadius:'50%',
                                    backgroundColor:'#3a3a3a', display:'flex', alignItems:'center', justifyContent:'center',
                                    flexShrink:0,
                                }}>
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="1.8">
                                        <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
                                    </svg>
                                </div>
                                <span style={{ flex:1, color:'#ccc', fontSize:'14px' }}>알림함 개선을 위해 의견을 들려주세요</span>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2">
                                    <path d="M9 18l6-6-6-6"/>
                                </svg>
                            </div>
                        )
                    }

                    const bgColor = item.read ? '#1a1a1a' : '#211a15'
                    return (
                        <div key={item.id} className="notif-item" style={{
                            display:'flex', alignItems:'flex-start', gap:'12px',
                            padding:'16px', borderBottom:'1px solid #242424',
                            backgroundColor: bgColor, cursor:'pointer',
                            transition:'background 0.1s',
                        }}>
                            {/* Icon Circle */}
                            <div style={{
                                width:'36px', height:'36px', borderRadius:'50%',
                                backgroundColor: item.read ? '#2a2a2a' : '#2d1e14',
                                display:'flex', alignItems:'center', justifyContent:'center',
                                flexShrink:0, marginTop:'2px',
                            }}>
                                {iconMap[item.icon]}
                            </div>

                            {/* Content */}
                            <div style={{ flex:1, minWidth:0 }}>
                                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'4px' }}>
                                    <span style={{ color: item.read ? '#888' : '#bbb', fontSize:'13px', fontWeight:'600' }}>{item.title}</span>
                                    <div style={{ display:'flex', alignItems:'center', gap:'8px' }}>
                                        <span style={{ color:'#666', fontSize:'12px', whiteSpace:'nowrap' }}>{item.timeAgo}</span>
                                        <button onClick={(e) => dismiss(item.id, e)} style={{ background:'none', border:'none', color:'#555', cursor:'pointer', padding:'2px', display:'flex' }}>
                                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                                                <circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>
                                            </svg>
                                        </button>
                                    </div>
                                </div>

                                {item.message && (
                                    <p style={{ color: item.read ? '#888' : '#d0d0d0', fontSize:'14px', lineHeight:'1.5', margin:'0 0 6px' }}>
                                        {item.message}
                                    </p>
                                )}

                                {item.highlight && (
                                    <p style={{ color:'#ff7043', fontSize:'13px', fontWeight:'600', margin:'0 0 4px' }}>
                                        {item.highlight}
                                    </p>
                                )}
                                {item.extra && (
                                    <button style={{ background:'none', border:'none', color:'#ff7043', fontSize:'13px', fontWeight:'700', cursor:'pointer', fontFamily:'inherit', padding:0 }}>
                                        {item.extra}
                                    </button>
                                )}
                            </div>

                            {/* Product Image */}
                            {item.image && (
                                <img
                                    src={item.image}
                                    alt=""
                                    style={{ width:'56px', height:'56px', borderRadius:'8px', objectFit:'cover', flexShrink:0 }}
                                    onError={e => { e.target.style.display='none' }}
                                />
                            )}
                        </div>
                    )
                })}
            </div>
        </div>
    )
}