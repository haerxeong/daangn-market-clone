export default function ChatItem({ chat }) {
    return (
        <div
            style={{
                display: 'flex',
                gap: '12px',
                padding: '14px 16px',
                borderBottom: '1px solid #2a2a2a',
                cursor: 'pointer',
                alignItems: 'center',
            }}
        >
            <div style={{ position: 'relative', flexShrink: 0 }}>
                <img
                    src={chat.img}
                    alt={chat.name}
                    style={{
                        width: '52px',
                        height: '52px',
                        borderRadius: '8px',
                        objectFit: 'cover',
                        backgroundColor: '#333',
                    }}
                />

                {chat.avatar ? (
                    <img
                        src={chat.avatar}
                        alt="avatar"
                        style={{
                            position: 'absolute',
                            bottom: '-4px',
                            right: '-4px',
                            width: '24px',
                            height: '24px',
                            borderRadius: '50%',
                            border: '2px solid #1a1a1a',
                            objectFit: 'cover',
                        }}
                    />
                ) : (
                    <div
                        style={{
                            position: 'absolute',
                            bottom: '-4px',
                            right: '-4px',
                            width: '24px',
                            height: '24px',
                            borderRadius: '50%',
                            border: '2px solid #1a1a1a',
                            backgroundColor: '#444',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}
                    >
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="#888">
                            <circle cx="12" cy="8" r="4" />
                            <path d="M4 20c0-4 3.582-7 8-7s8 3 8 7" />
                        </svg>
                    </div>
                )}
            </div>

            <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                    <span style={{ color: '#e8e8e8', fontSize: '14px', fontWeight: '600' }}>{chat.name}</span>
                    <span style={{ color: '#666', fontSize: '12px' }}>
            {chat.loc} · {chat.time}
          </span>
                </div>

                <p
                    style={{
                        color: '#888',
                        fontSize: '13px',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                    }}
                >
                    {chat.msg}
                </p>
            </div>
        </div>
    )
}