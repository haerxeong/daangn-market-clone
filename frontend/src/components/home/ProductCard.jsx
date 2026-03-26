import { HeartIcon, ChatBubble, PinIcon } from '../icons/Icons'

const fmt = (p) => p === 1 ? '1원' : p.toLocaleString('ko-KR') + '원'

export default function ProductCard({ product, onClick }) {
    return (
        <div
            onClick={() => onClick?.(product)}
            style={{
                display: 'flex',
                gap: '12px',
                padding: '16px',
                borderBottom: '1px solid #2a2a2a',
                cursor: 'pointer',
                transition: 'background .1s',
            }}
            onMouseEnter={e => e.currentTarget.style.background = '#222'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
        >
            <img
                src={product.image}
                alt={product.title}
                style={{ width: '110px', height: '110px', borderRadius: '10px', objectFit: 'cover', flexShrink: 0, backgroundColor: '#333' }}
                onError={e => e.target.src = 'https://via.placeholder.com/110?text=...'}
            />
            <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <p style={{ color: '#e8e8e8', fontSize: '15px', lineHeight: '1.4', margin: 0, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {product.title}
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#888', fontSize: '12px' }}>
                    <PinIcon size={12} />
                    <span>{product.distance} · {product.location} · {product.timeAgo}</span>
                </div>
                <p style={{ color: '#f0f0f0', fontSize: '15px', fontWeight: '700', margin: 0 }}>{fmt(product.price)}</p>
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', color: '#888', fontSize: '12px', marginTop: 'auto' }}>
                    {product.chats > 0 && <span style={{ display: 'flex', alignItems: 'center', gap: '3px' }}><ChatBubble size={13} /> {product.chats}</span>}
                    {product.likes > 0 && <span style={{ display: 'flex', alignItems: 'center', gap: '3px' }}><HeartIcon size={13} /> {product.likes}</span>}
                </div>
            </div>
        </div>
    )
}