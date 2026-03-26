import { ThumbUp, ChatBubble } from '../icons/Icons'

const categoryColors = {
    '일반': '#4a9eff',
    '생활/편의': '#ff9500',
    '맛집/음식': '#ff3b30',
}

export default function PostCard({ post, onClick }) {
    const { category, title, content, location, timeAgo, views, likes, comments } = post

    return (
        <div
            onClick={onClick}
            style={{
                padding: '16px',
                borderBottom: '1px solid #2a2a2a',
                cursor: 'pointer',
                transition: 'background 0.1s',
            }}
            onMouseEnter={e => e.currentTarget.style.background = '#222'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
        >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '6px' }}>
                <div style={{ flex: 1 }}>
                    <span style={{
                        display: 'inline-block',
                        padding: '2px 8px', borderRadius: '4px',
                        fontSize: '11px', fontWeight: '600',
                        backgroundColor: '#2a2a2a',
                        color: categoryColors[category] || '#aaa',
                        marginBottom: '8px',
                    }}>
                        {category}
                    </span>
                    <h3 style={{ color: '#f0f0f0', fontSize: '15px', fontWeight: '600', margin: 0 }}>{title}</h3>
                    {content && (
                        <p style={{
                            color: '#aaa', fontSize: '13px', margin: '4px 0 0',
                            overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                        }}>
                            {content}
                        </p>
                    )}
                </div>
                <button
                    onClick={e => e.stopPropagation()}
                    style={{ background: 'none', border: 'none', color: '#666', cursor: 'pointer', marginLeft: '8px', padding: 0 }}
                >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <circle cx="12" cy="5" r="1.5" /><circle cx="12" cy="12" r="1.5" /><circle cx="12" cy="19" r="1.5" />
                    </svg>
                </button>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '10px' }}>
                <span style={{ color: '#666', fontSize: '12px' }}>
                    {location} · {timeAgo} · 조회 {views}
                </span>
                <div style={{ display: 'flex', gap: '10px', color: '#888', fontSize: '12px' }}>
                    {likes > 0 && (
                        <span style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
                            <ThumbUp size={13} /> {likes}
                        </span>
                    )}
                    {comments > 0 && (
                        <span style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
                            <ChatBubble size={13} /> {comments}
                        </span>
                    )}
                </div>
            </div>
        </div>
    )
}