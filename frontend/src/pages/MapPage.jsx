import { SearchIcon } from '../components/icons/Icons'

export default function MapPage() {
    return (
        <div className="page-enter" style={{ position: 'relative', height: '100vh', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 10, padding: '12px 16px' }}>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center', backgroundColor: '#2a2a2a', borderRadius: '12px', padding: '12px 16px' }}>
                    <SearchIcon />
                    <span style={{ color: '#888', fontSize: '15px' }}>집 근처 업체 검색</span>
                    <div style={{ marginLeft: 'auto', width: '36px', height: '36px', borderRadius: '50%', overflow: 'hidden', backgroundColor: '#444' }}>
                        <img
                            src="https://images.unsplash.com/photo-1578632767115-351597cf2477?w=40&h=40&fit=crop"
                            alt="profile"
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                    </div>
                </div>

                <div style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>
                    {['🛍️ 포장주문', '% 할인중', '🐟 붕어빵', '🍽️ 음식점'].map((item, index) => (
                        <button
                            key={item}
                            style={{
                                padding: '8px 12px',
                                borderRadius: '20px',
                                backgroundColor: index === 1 ? '#ff7043' : '#2a2a2a',
                                color: '#f0f0f0',
                                border: 'none',
                                cursor: 'pointer',
                                fontSize: '12px',
                                whiteSpace: 'nowrap',
                            }}
                        >
                            {item}
                        </button>
                    ))}
                </div>
            </div>

            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, #1c2535 0%, #243040 40%, #1e2d3d 70%, #192330 100%)' }}>
                <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '60%', opacity: 0.25 }}>
                    <line x1="30%" y1="0" x2="40%" y2="100%" stroke="#4a7a9a" strokeWidth="22" />
                    <line x1="68%" y1="0" x2="62%" y2="100%" stroke="#4a7a9a" strokeWidth="14" />
                    <line x1="0" y1="38%" x2="100%" y2="43%" stroke="#4a7a9a" strokeWidth="28" />
                    <line x1="0" y1="70%" x2="100%" y2="74%" stroke="#4a7a9a" strokeWidth="12" />
                </svg>
            </div>

            <div
                style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    backgroundColor: '#1a1a1a',
                    borderRadius: '20px 20px 0 0',
                    padding: '16px',
                    boxShadow: '0 -4px 20px rgba(0,0,0,0.5)',
                }}
            >
                <div style={{ width: '40px', height: '4px', borderRadius: '2px', backgroundColor: '#3a3a3a', margin: '0 auto 16px' }} />
                <div style={{ backgroundColor: '#2a2a2a', borderRadius: '12px', padding: '14px 16px', display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                    <div style={{ width: '44px', height: '44px', borderRadius: '50%', backgroundColor: '#3a3a3a', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px', flexShrink: 0 }}>
                        🎂
                    </div>

                    <div style={{ flex: 1 }}>
                        <p style={{ color: '#aaa', fontSize: '12px', marginBottom: '2px' }}>선착순! 한정 수량 🥐</p>
                        <p style={{ color: '#f0f0f0', fontSize: '14px', fontWeight: '700' }}>뚜레쥬르 5,000원 즉시 할인</p>
                    </div>

                    <button
                        style={{
                            backgroundColor: '#3a3a3a',
                            color: '#f0f0f0',
                            border: 'none',
                            borderRadius: '20px',
                            padding: '8px 14px',
                            cursor: 'pointer',
                            fontSize: '13px',
                            fontWeight: '600',
                            whiteSpace: 'nowrap',
                        }}
                    >
                        할인 받기
                    </button>
                </div>

                <h3 style={{ color: '#f0f0f0', fontSize: '16px', fontWeight: '700', marginBottom: '14px' }}>
                    향동동 찐주민의 맛집 후기
                </h3>

                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    <img
                        src="https://images.unsplash.com/photo-1544025162-d76694265947?w=48&h=48&fit=crop"
                        alt="restaurant"
                        style={{ width: '44px', height: '44px', borderRadius: '50%', objectFit: 'cover' }}
                    />
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                            <span style={{ color: '#f0f0f0', fontSize: '14px', fontWeight: '600' }}>명륜진사갈비 향동점</span>
                            <span style={{ color: '#888', fontSize: '12px' }}>고기요리 · 단골 43</span>
                        </div>
                        <p style={{ color: '#ccc', fontSize: '13px' }}>향동동에서 가장 가성비 좋은 고기집입니다</p>
                    </div>
                </div>
            </div>
        </div>
    )
}