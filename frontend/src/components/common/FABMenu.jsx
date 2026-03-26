import { useState } from 'react'
import SellProductPage from "../../pages/SellProductPage.jsx";

const menuItems = [
    {
        id: 'job',
        label: '알바/과외/레슨',
        icon: (
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                <circle cx="11" cy="11" r="7" fill="#ff7043" opacity="0.2" stroke="#ff7043" strokeWidth="1.8" />
                <circle cx="11" cy="11" r="3" fill="#ff7043" />
                <path d="M20 20l-3-3" stroke="#ff7043" strokeWidth="2" strokeLinecap="round" />
            </svg>
        ),
    },
    {
        id: 'realty',
        label: '부동산',
        icon: (
            <svg width="26" height="26" viewBox="0 0 24 24">
                <rect x="3" y="10" width="18" height="11" rx="2" fill="#e91e8c" opacity="0.2" />
                <path d="M3 10L12 3l9 7" fill="none" stroke="#e91e8c" strokeWidth="2" />
                <rect x="9" y="15" width="6" height="6" fill="#e91e8c" opacity="0.7" />
            </svg>
        ),
    },
    {
        id: 'car',
        label: '중고차',
        icon: (
            <svg width="26" height="26" viewBox="0 0 24 24">
                <path d="M5 11l2-5h10l2 5" fill="#2196f3" opacity="0.3" stroke="#2196f3" strokeWidth="1.5" />
                <rect x="2" y="11" width="20" height="7" rx="2" fill="#2196f3" opacity="0.4" stroke="#2196f3" strokeWidth="1.5" />
                <circle cx="7" cy="18" r="2" fill="#2196f3" />
                <circle cx="17" cy="18" r="2" fill="#2196f3" />
            </svg>
        ),
    },
    {
        id: 'community',
        label: '동네생활',
        icon: (
            <svg width="26" height="26" viewBox="0 0 24 24">
                <rect x="4" y="3" width="16" height="18" rx="2" fill="#2196f3" opacity="0.2" stroke="#2196f3" strokeWidth="1.5" />
                <line x1="8" y1="9" x2="16" y2="9" stroke="#2196f3" strokeWidth="1.5" strokeLinecap="round" />
                <line x1="8" y1="13" x2="16" y2="13" stroke="#2196f3" strokeWidth="1.5" strokeLinecap="round" />
                <line x1="8" y1="17" x2="12" y2="17" stroke="#2196f3" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
        ),
    },
    {
        id: 'story',
        label: '스토리',
        icon: (
            <svg width="26" height="26" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="9" fill="#e91e63" opacity="0.2" stroke="#e91e63" strokeWidth="1.5" />
                <path d="M10 8l6 4-6 4V8z" fill="#e91e63" />
            </svg>
        ),
    },
]

const sellItems = [
    {
        id: 'multi',
        label: '여러 물건 팔기',
        icon: (
            <svg width="26" height="26" viewBox="0 0 24 24">
                <rect x="3" y="3" width="18" height="18" rx="3" fill="#ff9800" opacity="0.2" stroke="#ff9800" strokeWidth="1.5" />
                <path d="M8 12h8M12 8v8" stroke="#ff9800" strokeWidth="2" strokeLinecap="round" />
            </svg>
        ),
    },
    {
        id: 'single',
        label: '내 물건 팔기',
        icon: (
            <svg width="26" height="26" viewBox="0 0 24 24">
                <rect x="3" y="3" width="18" height="18" rx="3" fill="#ff7043" opacity="0.2" stroke="#ff7043" strokeWidth="1.5" />
                <path d="M8 12h8M12 8v8" stroke="#ff7043" strokeWidth="2" strokeLinecap="round" />
            </svg>
        ),
    },
]

export default function FABMenu({ onClose }) {
    const [page, setPage] = useState(null) // null | 'sell'

    if (page === 'sell') {
        return <SellProductPage onClose={onClose} />
    }

    return (
        <>
            {/* 딤 배경 */}
            <div
                onClick={onClose}
                style={{
                    position: 'fixed', inset: 0,
                    backgroundColor: 'rgba(0,0,0,0.55)',
                    zIndex: 400,
                    maxWidth: '430px', margin: '0 auto',
                    animation: 'fadeInDim .2s ease',
                }}
            />

            <style>{`
                @keyframes fadeInDim { from{opacity:0} to{opacity:1} }
                @keyframes slideUpMenu { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
            `}</style>

            {/* 메뉴 팝업 */}
            <div style={{
                position: 'fixed',
                bottom: '80px',
                left: '50%',
                zIndex: 500,
                display: 'flex', flexDirection: 'column', gap: '8px',
                animation: 'slideUpMenu .22s ease',
                maxWidth: 'calc(430px - 32px)',
            }}>
                {/* 상단 메뉴 그룹 (알바, 부동산, 중고차, 동네생활, 스토리) */}
                <div style={{
                    backgroundColor: '#2d2d2d',
                    borderRadius: '16px',
                    overflow: 'hidden',
                }}>
                    {menuItems.map((item, i) => (
                        <button
                            key={item.id}
                            onClick={onClose}
                            style={{
                                display: 'flex', alignItems: 'center', gap: '16px',
                                width: '100%', padding: '14px 20px',
                                background: 'none', border: 'none',
                                borderTop: i > 0 ? '1px solid rgba(255,255,255,0.06)' : 'none',
                                cursor: 'pointer', fontFamily: 'inherit', textAlign: 'left',
                            }}
                        >
                            <div style={{
                                width: '40px', height: '40px', borderRadius: '50%',
                                backgroundColor: '#3a3a3a',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                flexShrink: 0,
                            }}>
                                {item.icon}
                            </div>
                            <span style={{ color: '#f0f0f0', fontSize: '16px', fontWeight: '500' }}>
                                {item.label}
                            </span>
                        </button>
                    ))}
                </div>

                {/* 하단 판매 그룹 */}
                <div style={{
                    backgroundColor: '#2d2d2d',
                    borderRadius: '16px',
                    overflow: 'hidden',
                }}>
                    {sellItems.map((item, i) => (
                        <button
                            key={item.id}
                            onClick={() => {
                                if (item.id === 'single') setPage('sell')
                                else onClose()
                            }}
                            style={{
                                display: 'flex', alignItems: 'center', gap: '16px',
                                width: '100%', padding: '14px 20px',
                                background: 'none', border: 'none',
                                borderTop: i > 0 ? '1px solid rgba(255,255,255,0.06)' : 'none',
                                cursor: 'pointer', fontFamily: 'inherit', textAlign: 'left',
                            }}
                        >
                            <div style={{
                                width: '40px', height: '40px', borderRadius: '50%',
                                backgroundColor: '#3a3a3a',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                flexShrink: 0,
                            }}>
                                {item.icon}
                            </div>
                            <span style={{ color: '#f0f0f0', fontSize: '16px', fontWeight: '500' }}>
                                {item.label}
                            </span>
                        </button>
                    ))}
                </div>

                {/* X 닫기 버튼 */}
                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <button
                        onClick={onClose}
                        style={{
                            width: '48px', height: '48px', borderRadius: '50%',
                            backgroundColor: '#3a3a3a', border: 'none',
                            cursor: 'pointer', color: '#f0f0f0',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                        }}
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                            <path d="M18 6L6 18M6 6l12 12" />
                        </svg>
                    </button>
                </div>
            </div>
        </>
    )
}