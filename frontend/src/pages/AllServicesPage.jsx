const serviceGroups = [
    {
        group: '동네 거래',
        items: [
            { icon: '🛒', label: '중고거래', color: '#ff7043' },
            { icon: '🔍', label: '알바', color: '#ff7043' },
            { icon: '🏠', label: '부동산', color: '#e91e8c' },
            { icon: '🚗', label: '중고차', color: '#2196f3' },
            { icon: '🛍️', label: '스토어', color: '#ff9800' },
            { icon: '🥡', label: '포장주문', color: '#ff9800' },
        ],
    },
    {
        group: '동네 서비스',
        items: [
            { icon: '👕', label: '세탁 수거', color: '#2196f3' },
        ],
    },
    {
        group: '동네 이야기',
        items: [
            { icon: '👥', label: '모임', color: '#ff7043' },
            { icon: '☕', label: '온라인 카페', color: '#ff9800' },
            { icon: '📋', label: '동네생활', color: '#2196f3' },
            { icon: '🏢', label: '아파트', color: '#2196f3' },
            { icon: '▶️', label: '스토리', color: '#e91e63' },
            { icon: '📰', label: '한 입 뉴스', color: '#ff7043' },
        ],
    },
    {
        group: '비즈니스',
        items: [
            { icon: '🏪', label: '비즈프로필', color: '#ff9800' },
            { icon: '📣', label: '광고', color: '#ff7043' },
            { icon: '💼', label: '사장님 라운지', color: '#ff9800' },
        ],
    },
    {
        group: '금융/혜택',
        items: [
            { icon: '🥕', label: '당근페이', color: '#ff7043' },
            { icon: '💎', label: '혜택', color: '#7c4dff' },
        ],
    },
]

// SVG icon map matching the actual Karrot icons
function ServiceIconSvg({ label }) {
    const size = 28
    const icons = {
        '중고거래': <svg width={size} height={size} viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3" fill="#ff7043" opacity="0.15"/><path d="M8 12h8M12 8v8" stroke="#ff7043" strokeWidth="2" strokeLinecap="round"/><path d="M5 8l2-3h10l2 3" fill="none" stroke="#ff7043" strokeWidth="1.5"/></svg>,
        '알바': <svg width={size} height={size} viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" fill="none" stroke="#ff7043" strokeWidth="2"/><path d="M20 20l-3-3" stroke="#ff7043" strokeWidth="2" strokeLinecap="round"/></svg>,
        '부동산': <svg width={size} height={size} viewBox="0 0 24 24"><rect x="3" y="10" width="18" height="11" rx="1" fill="#e91e8c" opacity="0.2" stroke="#e91e8c" strokeWidth="1.8"/><path d="M3 10L12 3l9 7" fill="none" stroke="#e91e8c" strokeWidth="1.8"/><rect x="9" y="15" width="6" height="6" fill="#e91e8c" opacity="0.5"/></svg>,
        '중고차': <svg width={size} height={size} viewBox="0 0 24 24"><path d="M5 11l2-5h10l2 5" fill="#2196f3" opacity="0.3" stroke="#2196f3" strokeWidth="1.5"/><rect x="2" y="11" width="20" height="7" rx="2" fill="#2196f3" opacity="0.4" stroke="#2196f3" strokeWidth="1.5"/><circle cx="7" cy="18" r="2" fill="#2196f3"/><circle cx="17" cy="18" r="2" fill="#2196f3"/></svg>,
        '스토어': <svg width={size} height={size} viewBox="0 0 24 24"><rect x="4" y="11" width="16" height="10" rx="1" fill="#ff9800" opacity="0.3" stroke="#ff9800" strokeWidth="1.5"/><path d="M2 7h20l-2 4H4L2 7z" fill="#ff9800" opacity="0.5"/><path d="M9 11v6M15 11v6" stroke="#ff9800" strokeWidth="1.5"/></svg>,
        '포장주문': <svg width={size} height={size} viewBox="0 0 24 24"><rect x="5" y="8" width="14" height="13" rx="2" fill="#ff9800" opacity="0.3" stroke="#ff9800" strokeWidth="1.5"/><path d="M5 8l2-5h10l2 5" fill="none" stroke="#ff9800" strokeWidth="1.5"/><line x1="9" y1="13" x2="15" y2="13" stroke="#ff9800" strokeWidth="1.5" strokeLinecap="round"/></svg>,
        '세탁 수거': <svg width={size} height={size} viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2" fill="#2196f3" opacity="0.2" stroke="#2196f3" strokeWidth="1.5"/><path d="M8 9l2 2 4-4" stroke="#2196f3" strokeWidth="2" strokeLinecap="round"/><path d="M7 15s2-2 5 0 5 0 5 0" stroke="#2196f3" strokeWidth="1.5" strokeLinecap="round" fill="none"/></svg>,
        '모임': <svg width={size} height={size} viewBox="0 0 24 24"><circle cx="9" cy="8" r="3" fill="#ff7043" opacity="0.5"/><circle cx="15" cy="8" r="3" fill="#ff7043" opacity="0.8"/><path d="M3 20c0-3 2.5-5 6-5" stroke="#ff7043" strokeWidth="1.8" fill="none" strokeLinecap="round"/><path d="M9 20c0-3 2.5-5 6-5s6 2 6 5" stroke="#ff7043" strokeWidth="1.8" fill="none" strokeLinecap="round"/></svg>,
        '온라인 카페': <svg width={size} height={size} viewBox="0 0 24 24"><path d="M6 8h12v9a2 2 0 01-2 2H8a2 2 0 01-2-2V8z" fill="#ff9800" opacity="0.3" stroke="#ff9800" strokeWidth="1.5"/><path d="M18 10h2a2 2 0 010 4h-2" fill="none" stroke="#ff9800" strokeWidth="1.5"/><path d="M6 5h12" stroke="#ff9800" strokeWidth="1.5" strokeLinecap="round"/></svg>,
        '동네생활': <svg width={size} height={size} viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="2" fill="#2196f3" opacity="0.2" stroke="#2196f3" strokeWidth="1.5"/><line x1="8" y1="9" x2="16" y2="9" stroke="#2196f3" strokeWidth="1.5" strokeLinecap="round"/><line x1="8" y1="13" x2="16" y2="13" stroke="#2196f3" strokeWidth="1.5" strokeLinecap="round"/><line x1="8" y1="17" x2="12" y2="17" stroke="#2196f3" strokeWidth="1.5" strokeLinecap="round"/></svg>,
        '아파트': <svg width={size} height={size} viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="1" fill="#2196f3" opacity="0.2" stroke="#2196f3" strokeWidth="1.5"/><rect x="8" y="7" width="3" height="3" fill="#2196f3" opacity="0.6"/><rect x="13" y="7" width="3" height="3" fill="#2196f3" opacity="0.6"/><rect x="8" y="13" width="3" height="3" fill="#2196f3" opacity="0.6"/><rect x="13" y="13" width="3" height="3" fill="#2196f3" opacity="0.6"/></svg>,
        '스토리': <svg width={size} height={size} viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="#e91e63" opacity="0.2" stroke="#e91e63" strokeWidth="1.5"/><path d="M10 8l6 4-6 4V8z" fill="#e91e63"/></svg>,
        '한 입 뉴스': <svg width={size} height={size} viewBox="0 0 24 24"><path d="M19 3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2z" fill="#ff7043" opacity="0.2" stroke="#ff7043" strokeWidth="1.5"/><rect x="8" y="8" width="8" height="5" rx="1" fill="#ff7043" opacity="0.5"/><line x1="8" y1="16" x2="16" y2="16" stroke="#ff7043" strokeWidth="1.5" strokeLinecap="round"/></svg>,
        '비즈프로필': <svg width={size} height={size} viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3" fill="#ff9800" opacity="0.2" stroke="#ff9800" strokeWidth="1.5"/><circle cx="12" cy="10" r="3" fill="#ff9800" opacity="0.7"/><path d="M6 20c0-3 2.686-5 6-5s6 2 6 5" fill="#ff9800" opacity="0.5" stroke="#ff9800" strokeWidth="1.5" strokeLinecap="round"/></svg>,
        '광고': <svg width={size} height={size} viewBox="0 0 24 24"><path d="M18 8a3 3 0 010 6" fill="none" stroke="#ff7043" strokeWidth="1.8" strokeLinecap="round"/><path d="M6 8H4a2 2 0 000 4h2m0-4l6-5v14L6 12V8z" fill="#ff7043" opacity="0.4" stroke="#ff7043" strokeWidth="1.5"/></svg>,
        '사장님 라운지': <svg width={size} height={size} viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="14" rx="2" fill="#ff9800" opacity="0.2" stroke="#ff9800" strokeWidth="1.5"/><path d="M7 7V5a5 5 0 0110 0v2" fill="none" stroke="#ff9800" strokeWidth="1.5" strokeLinecap="round"/><line x1="12" y1="12" x2="12" y2="16" stroke="#ff9800" strokeWidth="1.8" strokeLinecap="round"/></svg>,
        '당근페이': <svg width={size} height={size} viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="#ff7043" opacity="0.15" stroke="#ff7043" strokeWidth="1.5"/><text x="12" y="16" textAnchor="middle" fontSize="10" fill="#ff7043" fontWeight="700">pay</text></svg>,
        '혜택': <svg width={size} height={size} viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14 2 9.27l6.91-1.01L12 2z" fill="#7c4dff" opacity="0.5" stroke="#7c4dff" strokeWidth="1.5"/></svg>,
    }
    return icons[label] || <span style={{ fontSize: '22px' }}>•</span>
}

export default function AllServicesPage({ onBack }) {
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
            animation: 'slideInR 0.22s ease',
        }}>
            <style>{`
                @keyframes slideInR {
                    from { opacity:0; transform:translateX(24px); }
                    to   { opacity:1; transform:translateX(0); }
                }
                .svc-item:hover { background: #252525; border-radius: 10px; }
            `}</style>

            {/* Header */}
            <div style={{
                display:'flex', alignItems:'center', justifyContent:'center',
                padding:'14px 16px', borderBottom:'1px solid #2a2a2a', position:'relative',
            }}>
                <button onClick={onBack} style={{ position:'absolute', left:'16px', background:'none', border:'none', color:'#f0f0f0', cursor:'pointer', padding:'4px' }}>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                        <path d="M15 18l-6-6 6-6"/>
                    </svg>
                </button>
                <h1 style={{ color:'#f0f0f0', fontSize:'17px', fontWeight:'700', margin:0 }}>전체 서비스</h1>
            </div>

            {/* Content */}
            <div style={{ flex:1, overflowY:'auto', padding:'8px 16px 32px' }}>
                {serviceGroups.map(({ group, items }) => (
                    <div key={group} style={{ marginBottom:'8px' }}>
                        <h2 style={{
                            color:'#888', fontSize:'13px', fontWeight:'700',
                            padding:'20px 4px 12px', margin:0, letterSpacing:'0.3px',
                        }}>{group}</h2>

                        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'2px' }}>
                            {items.map(({ label }) => (
                                <button key={label} className="svc-item" style={{
                                    display:'flex', alignItems:'center', gap:'14px',
                                    padding:'14px 12px', background:'none', border:'none',
                                    cursor:'pointer', fontFamily:'inherit', textAlign:'left',
                                    transition:'background 0.1s',
                                }}>
                                    <div style={{
                                        width:'46px', height:'46px', borderRadius:'14px',
                                        backgroundColor:'#252525',
                                        display:'flex', alignItems:'center', justifyContent:'center',
                                        flexShrink:0,
                                    }}>
                                        <ServiceIconSvg label={label} />
                                    </div>
                                    <span style={{ color:'#e0e0e0', fontSize:'15px' }}>{label}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}