import { formatPrice } from '../../utils/format'
import { ChatBubble, HeartIcon, MoreVert, PinIcon } from '../icons/Icons'

export default function ProductCard({ product }) {
    return (
        <div
            style={{
                display: 'flex',
                gap: '12px',
                padding: '16px',
                borderBottom: '1px solid #2a2a2a',
                cursor: 'pointer',
            }}
        >
            <img
                src={product.image}
                alt={product.title}
                style={{
                    width: '110px',
                    height: '110px',
                    borderRadius: '10px',
                    objectFit: 'cover',
                    flexShrink: 0,
                    backgroundColor: '#333',
                }}
            />

            <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <p
                        style={{
                            color: '#e8e8e8',
                            fontSize: '15px',
                            lineHeight: '1.4',
                            flex: 1,
                            paddingRight: '8px',
                            display: '-webkit-box',
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden',
                        }}
                    >
                        {product.title}
                    </p>

                    <button style={{ background: 'none', border: 'none', color: '#666', cursor: 'pointer', padding: 0 }}>
                        <MoreVert />
                    </button>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#888', fontSize: '12px' }}>
                    <PinIcon size={12} />
                    <span>
            {product.distance} · {product.location} · {product.timeAgo}
          </span>
                </div>

                <p style={{ color: '#f0f0f0', fontSize: '15px', fontWeight: '700' }}>{formatPrice(product.price)}</p>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', color: '#888', fontSize: '12px', marginTop: 'auto' }}>
                    {product.chats > 0 && (
                        <span style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
              <ChatBubble size={13} /> {product.chats}
            </span>
                    )}
                    {product.likes > 0 && (
                        <span style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
              <HeartIcon size={13} /> {product.likes}
            </span>
                    )}
                </div>
            </div>
        </div>
    )
}