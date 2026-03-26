import { useState, useRef } from 'react'
import { BackIcon, HomeNavIcon, ShareIcon, MoreIcon, HeartIcon, ChevRightIcon } from '../components/icons/Icons.jsx'

const fmt = (p) => p === 1 ? '1원' : p.toLocaleString('ko-KR') + '원'

function FakeMap({ tradeLocation }) {
    return (
        <div style={{ position: 'relative', width: '100%', height: '160px', borderRadius: '12px', overflow: 'hidden', backgroundColor: '#1e2d3d' }}>
            <svg width="100%" height="100%" viewBox="0 0 360 160" preserveAspectRatio="xMidYMid slice">
                <rect width="360" height="160" fill="#1e2d3d" />
                <line x1="0" y1="80" x2="360" y2="80" stroke="#2a4060" strokeWidth="24" />
                <line x1="0" y1="95" x2="360" y2="95" stroke="#243650" strokeWidth="6" />
                <line x1="140" y1="0" x2="155" y2="160" stroke="#2a4060" strokeWidth="18" />
                <line x1="240" y1="0" x2="248" y2="160" stroke="#2a4060" strokeWidth="12" />
                <rect x="20" y="30" width="90" height="55" rx="6" fill="#1e3a2a" opacity="0.7" />
                <text x="35" y="52" fill="#3a7a4a" fontSize="9" fontFamily="sans-serif">신사근린공원</text>
                <text x="195" y="120" fill="#8ab0cc" fontSize="10" fontFamily="sans-serif">새절역</text>
                <text x="25" y="130" fill="#8ab0cc" fontSize="9" fontFamily="sans-serif">신사2동</text>
                <text x="220" y="48" fill="#8ab0cc" fontSize="9" fontFamily="sans-serif">은평춘당</text>
                <circle cx="210" cy="115" r="5" fill="white" opacity="0.7" />
                {/* Pin */}
                <circle cx="210" cy="78" r="18" fill="#ff7043" opacity="0.25" />
                <circle cx="210" cy="78" r="10" fill="#ff7043" />
                <circle cx="210" cy="78" r="4" fill="white" />
                <polygon points="210,92 205,82 215,82" fill="#ff7043" />
            </svg>
            <button style={{
                position: 'absolute', bottom: '10px', right: '10px',
                backgroundColor: 'rgba(0,0,0,0.6)', color: 'white', border: 'none',
                borderRadius: '8px', padding: '6px 10px', fontSize: '12px', cursor: 'pointer',
                fontFamily: 'inherit', display: 'flex', alignItems: 'center', gap: '4px',
            }}>
                지도 보기
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />
                </svg>
            </button>
        </div>
    )
}

export default function ProductDetailPage({ product, onBack }) {
    const [liked, setLiked] = useState(false)
    const [imgIdx, setImgIdx] = useState(0)

    return (
        <div
            style={{
                position: 'fixed', inset: 0, backgroundColor: '#1a1a1a',
                zIndex: 300, display: 'flex', flexDirection: 'column',
                maxWidth: '430px', margin: '0 auto', overflowY: 'auto',
                animation: 'slideUp .28s cubic-bezier(.32,.72,0,1)',
            }}
        >
            <style>{`
                @keyframes slideUp {
                    from { opacity:0; transform:translateY(100%); }
                    to   { opacity:1; transform:translateY(0); }
                }
            `}</style>

            {/* ── Hero Image ── */}
            <div style={{ position: 'relative', width: '100%', aspectRatio: '1/1', backgroundColor: '#111', flexShrink: 0 }}>
                <img
                    src={product.images[imgIdx]}
                    alt={product.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    onError={e => e.target.src = 'https://via.placeholder.com/600?text=...'}
                />

                {/* Overlay top nav */}
                <div style={{
                    position: 'absolute', top: 0, left: 0, right: 0,
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    padding: '12px 16px',
                    background: 'linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, transparent 100%)',
                }}>
                    <div style={{ display: 'flex', gap: '4px' }}>
                        {[
                            { action: onBack, icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round"><path d="M15 18l-6-6 6-6"/></svg> },
                            { action: null,   icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg> },
                        ].map(({ action, icon }, i) => (
                            <button key={i} onClick={action} style={{ background: 'rgba(0,0,0,0.3)', border: 'none', cursor: 'pointer', width: '36px', height: '36px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(4px)' }}>
                                {icon}
                            </button>
                        ))}
                    </div>
                    <div style={{ display: 'flex', gap: '4px' }}>
                        {[
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8"><path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8M16 6l-4-4-4 4M12 2v13" strokeLinecap="round"/></svg>,
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="white"><circle cx="12" cy="5" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="12" cy="19" r="1.5"/></svg>,
                        ].map((icon, i) => (
                            <button key={i} style={{ background: 'rgba(0,0,0,0.3)', border: 'none', cursor: 'pointer', width: '36px', height: '36px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(4px)' }}>
                                {icon}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Dot indicator */}
                {product.images.length > 1 && (
                    <div style={{ position: 'absolute', bottom: '12px', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '6px' }}>
                        {product.images.map((_, i) => (
                            <button key={i} onClick={() => setImgIdx(i)} style={{
                                width: i === imgIdx ? '20px' : '6px', height: '6px', borderRadius: '3px',
                                backgroundColor: i === imgIdx ? 'white' : 'rgba(255,255,255,0.5)',
                                border: 'none', cursor: 'pointer', transition: 'all 0.2s', padding: 0,
                            }} />
                        ))}
                    </div>
                )}
            </div>

            {/* ── Content ── */}
            <div style={{ flex: 1, paddingBottom: '80px' }}>

                {/* Seller */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '14px 16px', borderBottom: '1px solid #2a2a2a' }}>
                    <div style={{ width: '44px', height: '44px', borderRadius: '50%', backgroundColor: '#3a3a3a', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="#888"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.582-7 8-7s8 3 8 7"/></svg>
                    </div>
                    <div style={{ flex: 1 }}>
                        <p style={{ color: '#f0f0f0', fontSize: '15px', fontWeight: '700', margin: '0 0 2px' }}>{product.seller.name}</p>
                        <p style={{ color: '#888', fontSize: '13px', margin: 0 }}>{product.seller.location}</p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                        <p style={{ color: '#ff7043', fontSize: '15px', fontWeight: '700', margin: '0 0 2px' }}>
                            {product.seller.temperature}°C <span style={{ fontSize: '18px' }}>😊</span>
                        </p>
                        <button style={{ background: 'none', border: 'none', color: '#888', fontSize: '12px', cursor: 'pointer', fontFamily: 'inherit', textDecoration: 'underline', padding: 0 }}>매너온도</button>
                    </div>
                </div>

                {/* Title & Price */}
                <div style={{ padding: '18px 16px 14px' }}>
                    <h1 style={{ color: '#f0f0f0', fontSize: '20px', fontWeight: '700', lineHeight: '1.35', margin: '0 0 10px' }}>{product.title}</h1>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px', flexWrap: 'wrap' }}>
                        <span style={{ color: '#f0f0f0', fontSize: '20px', fontWeight: '800' }}>{fmt(product.price)}</span>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <span style={{ fontSize: '16px' }}>🥕</span>
                            <span style={{ color: '#ff7043', fontSize: '13px', fontWeight: '600' }}>pay</span>
                        </div>
                        <button style={{ background: 'none', border: 'none', color: '#ff7043', fontSize: '13px', fontWeight: '600', cursor: 'pointer', fontFamily: 'inherit', textDecoration: 'underline', padding: 0 }}>
                            가격 제안하기
                        </button>
                    </div>
                    <p style={{ color: '#888', fontSize: '13px', margin: 0 }}>
                        <span style={{ textDecoration: 'underline', cursor: 'pointer' }}>{product.categoryLabel}</span> · 끌올 {product.timeAgo}
                    </p>
                </div>

                {/* Description */}
                <div style={{ padding: '0 16px 20px', borderBottom: '1px solid #2a2a2a' }}>
                    <p style={{ color: '#d0d0d0', fontSize: '15px', lineHeight: '1.7', margin: 0, whiteSpace: 'pre-line' }}>
                        {product.description}
                    </p>
                </div>

                {/* Trade Location */}
                <div style={{ padding: '18px 16px', borderBottom: '1px solid #2a2a2a' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '12px' }}>
                        <span style={{ color: '#888', fontSize: '14px' }}>거래 희망 장소</span>
                        <button style={{ background: 'none', border: 'none', color: '#f0f0f0', fontSize: '14px', fontWeight: '600', cursor: 'pointer', fontFamily: 'inherit', display: 'flex', alignItems: 'center', gap: '4px', padding: 0 }}>
                            {product.tradeLocation}
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6"/></svg>
                        </button>
                    </div>
                    <FakeMap tradeLocation={product.tradeLocation} />
                </div>

                {/* Stats & Report */}
                <div style={{ padding: '14px 16px', borderBottom: '1px solid #2a2a2a' }}>
                    <p style={{ color: '#666', fontSize: '13px', margin: '0 0 10px' }}>관심 {product.likes} · 조회 {product.views}</p>
                    <button style={{ background: 'none', border: 'none', color: '#888', fontSize: '13px', textDecoration: 'underline', cursor: 'pointer', fontFamily: 'inherit', padding: 0 }}>
                        이 게시글 신고하기
                    </button>
                </div>

                {/* Related Products */}
                {product.relatedProducts?.length > 0 && (
                    <div style={{ padding: '20px 0' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 16px', marginBottom: '14px' }}>
                            <h3 style={{ color: '#f0f0f0', fontSize: '16px', fontWeight: '700', margin: 0 }}>보고 있는 물품과 비슷한 물품</h3>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2"><path d="M9 18l6-6-6-6"/></svg>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', padding: '0 16px' }}>
                            {product.relatedProducts.map(rp => (
                                <div key={rp.id} style={{ cursor: 'pointer' }}>
                                    <img src={rp.image} alt={rp.title}
                                         style={{ width: '100%', aspectRatio: '1/1', borderRadius: '10px', objectFit: 'cover', backgroundColor: '#2a2a2a', display: 'block', marginBottom: '8px' }}
                                         onError={e => e.target.src = 'https://via.placeholder.com/200?text=...'} />
                                    <p style={{ color: '#d0d0d0', fontSize: '13px', margin: '0 0 4px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{rp.title}</p>
                                    <p style={{ color: '#f0f0f0', fontSize: '14px', fontWeight: '700', margin: 0 }}>{fmt(rp.price)}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* ── Bottom CTA ── */}
            <div style={{
                position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)',
                width: '100%', maxWidth: '430px', backgroundColor: '#1a1a1a',
                borderTop: '1px solid #2a2a2a', padding: '12px 16px',
                display: 'flex', alignItems: 'center', gap: '14px', zIndex: 400,
            }}>
                <button
                    onClick={() => setLiked(l => !l)}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', color: liked ? '#ff7043' : '#888', flexShrink: 0, display: 'flex', alignItems: 'center', padding: '4px' }}
                >
                    <svg width="26" height="26" viewBox="0 0 24 24" fill={liked ? '#ff7043' : 'none'} stroke={liked ? '#ff7043' : 'currentColor'} strokeWidth="1.8">
                        <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
                    </svg>
                </button>
                <div style={{ width: '1px', height: '22px', backgroundColor: '#3a3a3a', flexShrink: 0 }} />
                <button style={{ flex: 1, backgroundColor: '#ff7043', color: 'white', border: 'none', borderRadius: '12px', padding: '15px', fontSize: '16px', fontWeight: '700', cursor: 'pointer', fontFamily: 'inherit' }}>
                    채팅하기
                </button>
            </div>
        </div>
    )
}