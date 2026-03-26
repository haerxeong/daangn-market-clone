import { useState } from 'react'
import Hdr from '../components/common/Hdr'
import IconBtn from '../components/common/IconBtn'
import { ChevronRight, SettingsIcon } from '../components/icons/Icons'
import MenuSec from '../components/mypage/MenuSec'
import {
    actMn,
    bizMn,
    intMn,
    services2,
    setMn,
    supMn,
    tradeMn,
} from '../utils/constants'

export default function MyPage() {
    const [banner, setBanner] = useState(true)

    return (
        <div className="page-enter" style={{ overflowY: 'auto' }}>
            <Hdr
                right={
                    <IconBtn>
                        <SettingsIcon />
                    </IconBtn>
                }
            >
                <h1 style={{ color: '#f0f0f0', fontSize: '20px', fontWeight: '700' }}>나의 당근</h1>
            </Hdr>

            <div style={{ padding: '12px 16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div style={{ backgroundColor: '#232323', borderRadius: '16px', padding: '16px 20px', display: 'flex', alignItems: 'center', gap: '14px' }}>
                    <img
                        src="https://images.unsplash.com/photo-1578632767115-351597cf2477?w=80&h=80&fit=crop"
                        alt="profile"
                        style={{ width: '56px', height: '56px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #3a3a3a' }}
                    />
                    <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span style={{ color: '#f0f0f0', fontSize: '17px', fontWeight: '700' }}>362112</span>
                        <span style={{ backgroundColor: '#ff7043', color: 'white', fontSize: '12px', fontWeight: '700', padding: '3px 8px', borderRadius: '8px' }}>
              38.3°C
            </span>
                    </div>
                    <ChevronRight />
                </div>

                <div style={{ backgroundColor: '#232323', borderRadius: '16px', padding: '16px 20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <span style={{ fontSize: '20px' }}>🥕</span>
                            <span style={{ color: '#ff7043', fontSize: '16px', fontWeight: '700' }}>pay</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#f0f0f0', fontSize: '16px', fontWeight: '700' }}>
                            0원 <ChevronRight />
                        </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <button style={{ background: 'none', border: 'none', color: '#aaa', fontSize: '15px', cursor: 'pointer' }}>충전</button>
                        <div style={{ width: '1px', height: '14px', backgroundColor: '#3a3a3a' }} />
                        <button style={{ background: 'none', border: 'none', color: '#aaa', fontSize: '15px', cursor: 'pointer' }}>송금</button>
                        <div style={{ marginLeft: 'auto' }}>
                            <button
                                style={{
                                    backgroundColor: 'transparent',
                                    border: '2px solid #3a3a3a',
                                    color: '#f0f0f0',
                                    borderRadius: '20px',
                                    padding: '8px 16px',
                                    cursor: 'pointer',
                                    fontSize: '14px',
                                    fontWeight: '600',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '6px',
                                }}
                            >
                                ⇌ 결제
                            </button>
                        </div>
                    </div>
                </div>

                {banner && (
                    <div style={{ backgroundColor: '#232323', borderRadius: '16px', padding: '16px 20px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <span style={{ fontSize: '28px' }}>💵</span>
                        <div style={{ flex: 1 }}>
                            <p style={{ color: '#f0f0f0', fontSize: '14px', fontWeight: '700' }}>4월까지 20만원 쓰면 17만원 캐시백!</p>
                            <p style={{ color: '#888', fontSize: '12px', marginTop: '2px' }}>이벤트 자세히 보기</p>
                        </div>
                        <button
                            onClick={() => setBanner(false)}
                            style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer', fontSize: '22px', lineHeight: 1 }}
                        >
                            ×
                        </button>
                    </div>
                )}

                <div style={{ backgroundColor: '#232323', borderRadius: '16px', padding: '16px 20px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                        <span style={{ color: '#f0f0f0', fontSize: '15px', fontWeight: '700' }}>서비스</span>
                        <ChevronRight />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
                        {services2.map(([icon, label]) => (
                            <button
                                key={label}
                                style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    gap: '6px',
                                    background: 'none',
                                    border: 'none',
                                    cursor: 'pointer',
                                }}
                            >
                                <div style={{ width: '48px', height: '48px', borderRadius: '14px', backgroundColor: '#2a2a2a', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px' }}>
                                    {icon}
                                </div>
                                <span style={{ color: '#ccc', fontSize: '12px', textAlign: 'center' }}>{label}</span>
                            </button>
                        ))}
                    </div>
                </div>

                <MenuSec title="나의 거래" items={tradeMn} />
                <MenuSec title="나의 관심" items={intMn} />
                <MenuSec title="나의 활동" items={actMn} />
                <MenuSec title="나의 비즈니스" items={bizMn} />
                <MenuSec title="설정" items={setMn} />
                <MenuSec title="고객지원" items={supMn} />

                <div style={{ padding: '16px 4px 80px', color: '#555', fontSize: '12px', lineHeight: '1.6' }}>
                    <p style={{ marginBottom: '4px' }}>
                        <span style={{ textDecoration: 'underline', cursor: 'pointer' }}>(주) 당근마켓 사업자 정보</span> ›
                    </p>
                    <p>당근마켓은 본 플랫폼을 통한 통신판매의 당사자가 아니며, 해당 거래정보 및 내용에 대하여 책임을 지지 않습니다.</p>
                </div>
            </div>
        </div>
    )
}