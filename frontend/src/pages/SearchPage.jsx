import { useState, useRef, useEffect } from 'react'

const RECENT_SEARCHES_KEY = 'karrot_recent_searches'

const defaultRecentSearches = [
    '데크', '스케이트보드', '보드', '더뮤지엄비지터',
    '더콜디스트모먼트', '프렌치오브', '에듀플레이어 cd',
    '에듀플레이어', 'Cd player', '이우가마카라스', '필통', '에디파이어',
]

const searchCategories = [
    { icon: '🔍', label: '알바', color: '#ff7043' },
    { icon: '🏠', label: '부동산', color: '#e91e8c' },
    { icon: '🚗', label: '중고차', color: '#2196f3' },
    { icon: '👥', label: '모임', color: '#ff7043' },
    { icon: '🏃', label: '동네', color: '#8d6e63' },
    { icon: '☰', label: '전체', color: '#888' },
]

export default function SearchPage({ onClose }) {
    const [query, setQuery] = useState('')
    const [recentSearches, setRecentSearches] = useState(defaultRecentSearches)
    const inputRef = useRef(null)

    useEffect(() => {
        // focus input on mount with slight delay for animation
        const t = setTimeout(() => inputRef.current?.focus(), 100)
        return () => clearTimeout(t)
    }, [])

    const handleSearch = (term) => {
        const q = term || query
        if (!q.trim()) return
        setRecentSearches(prev => {
            const filtered = prev.filter(s => s !== q)
            return [q, ...filtered].slice(0, 20)
        })
        // Navigate to search results (stub)
        console.log('Search:', q)
    }

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') handleSearch()
    }

    const removeSearch = (item, e) => {
        e.stopPropagation()
        setRecentSearches(prev => prev.filter(s => s !== item))
    }

    const clearAll = () => setRecentSearches([])

    return (
        <div
            style={{
                position: 'fixed',
                inset: 0,
                backgroundColor: '#1a1a1a',
                zIndex: 200,
                display: 'flex',
                flexDirection: 'column',
                maxWidth: '430px',
                margin: '0 auto',
                animation: 'slideInSearch 0.2s ease',
            }}
        >
            <style>{`
                @keyframes slideInSearch {
                    from { opacity: 0; transform: translateY(-8px); }
                    to   { opacity: 1; transform: translateY(0); }
                }
                .search-item:hover { background: #252525; }
                .search-cat-btn:hover { opacity: 0.8; }
            `}</style>

            {/* Search Bar Row */}
            <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '12px 16px',
                borderBottom: '1px solid #2a2a2a',
            }}>
                <button
                    onClick={onClose}
                    style={{ background: 'none', border: 'none', color: '#f0f0f0', cursor: 'pointer', padding: '4px', flexShrink: 0 }}
                >
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                        <path d="M15 18l-6-6 6-6" />
                    </svg>
                </button>

                <div style={{
                    flex: 1,
                    display: 'flex',
                    alignItems: 'center',
                    backgroundColor: '#2a2a2a',
                    borderRadius: '10px',
                    padding: '0 12px',
                    gap: '8px',
                }}>
                    <input
                        ref={inputRef}
                        value={query}
                        onChange={e => setQuery(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="향동동 근처에서 검색"
                        style={{
                            flex: 1,
                            background: 'none',
                            border: 'none',
                            outline: 'none',
                            color: '#f0f0f0',
                            fontSize: '15px',
                            padding: '12px 0',
                            fontFamily: 'inherit',
                        }}
                    />
                    <button style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer', padding: '4px', display: 'flex' }}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                            <rect x="3" y="3" width="18" height="18" rx="3" />
                            <circle cx="12" cy="11" r="3" />
                            <path d="M6 21v-1a6 6 0 0112 0v1" />
                        </svg>
                    </button>
                </div>

                <button
                    onClick={onClose}
                    style={{ background: 'none', border: 'none', color: '#f0f0f0', cursor: 'pointer', fontSize: '15px', fontFamily: 'inherit', flexShrink: 0, padding: '4px' }}
                >
                    닫기
                </button>
            </div>

            {/* Scrollable Content */}
            <div style={{ flex: 1, overflowY: 'auto' }}>
                {/* Category Shortcuts */}
                <div style={{
                    display: 'flex',
                    gap: '0',
                    padding: '16px 8px',
                    borderBottom: '1px solid #2a2a2a',
                }}>
                    {searchCategories.map(({ icon, label, color }) => (
                        <button
                            key={label}
                            className="search-cat-btn"
                            style={{
                                flex: 1,
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                gap: '6px',
                                background: 'none',
                                border: 'none',
                                cursor: 'pointer',
                                fontFamily: 'inherit',
                                padding: '6px 4px',
                            }}
                        >
                            <div style={{
                                width: '52px',
                                height: '52px',
                                borderRadius: '50%',
                                backgroundColor: '#2a2a2a',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '24px',
                            }}>
                                {/* Icon per category */}
                                <CategoryIcon label={label} color={color} />
                            </div>
                            <span style={{ color: '#ccc', fontSize: '12px' }}>{label}</span>
                        </button>
                    ))}
                </div>

                {/* 당근 소식 */}
                <div style={{ padding: '20px 16px 0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                        <span style={{ color: '#f0f0f0', fontSize: '15px', fontWeight: '700' }}>당근 소식</span>
                        <button style={{ background: 'none', border: 'none', color: '#888', fontSize: '13px', cursor: 'pointer', fontFamily: 'inherit' }}>더보기</button>
                    </div>
                    <div style={{
                        backgroundColor: '#252525',
                        borderRadius: '12px',
                        padding: '14px 16px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        marginBottom: '24px',
                        cursor: 'pointer',
                    }}>
                        <span style={{ fontSize: '22px' }}>🎪</span>
                        <span style={{ color: '#e0e0e0', fontSize: '14px' }}>놓치면 아쉬운 동네 행사</span>
                    </div>
                </div>

                {/* 최근 검색 */}
                <div style={{ padding: '0 16px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                        <span style={{ color: '#f0f0f0', fontSize: '15px', fontWeight: '700' }}>최근 검색</span>
                        <button
                            onClick={clearAll}
                            style={{ background: 'none', border: 'none', color: '#888', fontSize: '13px', cursor: 'pointer', fontFamily: 'inherit' }}
                        >
                            전체 삭제
                        </button>
                    </div>

                    {recentSearches.length === 0 ? (
                        <div style={{ color: '#666', fontSize: '14px', padding: '24px 0', textAlign: 'center' }}>
                            최근 검색 내역이 없어요
                        </div>
                    ) : (
                        recentSearches.map((item) => (
                            <div
                                key={item}
                                className="search-item"
                                onClick={() => handleSearch(item)}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '14px',
                                    padding: '14px 0',
                                    borderBottom: '1px solid #242424',
                                    cursor: 'pointer',
                                    borderRadius: '4px',
                                    transition: 'background 0.1s',
                                }}
                            >
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="1.8">
                                    <circle cx="12" cy="12" r="9" />
                                    <path d="M12 7v5l3 3" strokeLinecap="round" />
                                </svg>
                                <span style={{ flex: 1, color: '#d0d0d0', fontSize: '15px' }}>{item}</span>
                                <button
                                    onClick={(e) => removeSearch(item, e)}
                                    style={{ background: 'none', border: 'none', color: '#666', cursor: 'pointer', padding: '4px', display: 'flex', alignItems: 'center' }}
                                >
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                                        <path d="M18 6L6 18M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    )
}

function CategoryIcon({ label, color }) {
    const icons = {
        '알바': (
            <svg width="26" height="26" viewBox="0 0 24 24" fill={color}>
                <circle cx="11" cy="11" r="7" fill="none" stroke={color} strokeWidth="2"/>
                <path d="M20 20l-3-3" stroke={color} strokeWidth="2" strokeLinecap="round"/>
                <circle cx="11" cy="11" r="3" fill={color} opacity="0.4"/>
            </svg>
        ),
        '부동산': (
            <svg width="26" height="26" viewBox="0 0 24 24" fill={color}>
                <rect x="3" y="10" width="18" height="11" rx="1" fill={color} opacity="0.2" stroke={color} strokeWidth="1.5"/>
                <path d="M3 10L12 3l9 7" fill="none" stroke={color} strokeWidth="1.8"/>
                <rect x="9" y="15" width="6" height="6" fill={color} opacity="0.6"/>
            </svg>
        ),
        '중고차': (
            <svg width="26" height="26" viewBox="0 0 24 24" fill={color}>
                <path d="M5 11l2-5h10l2 5" fill={color} opacity="0.3" stroke={color} strokeWidth="1.5" strokeLinejoin="round"/>
                <rect x="2" y="11" width="20" height="7" rx="2" fill={color} opacity="0.5" stroke={color} strokeWidth="1.5"/>
                <circle cx="7" cy="18" r="2.5" fill={color}/>
                <circle cx="17" cy="18" r="2.5" fill={color}/>
            </svg>
        ),
        '모임': (
            <svg width="26" height="26" viewBox="0 0 24 24" fill={color}>
                <circle cx="9" cy="8" r="3" fill={color} opacity="0.5"/>
                <circle cx="15" cy="8" r="3" fill={color} opacity="0.8"/>
                <path d="M3 20c0-3.314 2.686-5 6-5" stroke={color} strokeWidth="1.5" strokeLinecap="round" fill="none"/>
                <path d="M9 20c0-3.314 2.686-5 6-5s6 1.686 6 5" stroke={color} strokeWidth="1.5" strokeLinecap="round" fill="none"/>
            </svg>
        ),
        '동네': (
            <svg width="26" height="26" viewBox="0 0 24 24" fill={color} opacity="0.7">
                <path d="M13 5c0-1.1-.9-2-2-2s-2 .9-2 2c0 1.5 2 4 2 4s2-2.5 2-4z"/>
                <path d="M6 19l2-8 4 3 4-3 2 8H6z" opacity="0.5"/>
            </svg>
        ),
        '전체': (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round">
                <line x1="3" y1="6" x2="21" y2="6"/>
                <line x1="3" y1="12" x2="21" y2="12"/>
                <line x1="3" y1="18" x2="21" y2="18"/>
            </svg>
        ),
    }
    return icons[label] || <span style={{ fontSize: '22px' }}>•</span>
}