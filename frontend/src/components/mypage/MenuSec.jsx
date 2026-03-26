import { ChevronRight } from '../icons/Icons'

export default function MenuSec({ title, items }) {
    return (
        <div style={{ backgroundColor: '#232323', borderRadius: '16px', marginBottom: '10px', overflow: 'hidden' }}>
            {title && (
                <div style={{ padding: '16px 20px 8px', color: '#888', fontSize: '13px', fontWeight: '600' }}>
                    {title}
                </div>
            )}

            {items.map(([icon, label], index) => (
                <button
                    key={label}
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '14px',
                        width: '100%',
                        padding: '16px 20px',
                        background: 'none',
                        border: 'none',
                        borderTop: index > 0 ? '1px solid #2a2a2a' : 'none',
                        cursor: 'pointer',
                        textAlign: 'left',
                        color: '#f0f0f0',
                        fontSize: '15px',
                    }}
                >
                    <span style={{ fontSize: '18px', width: '24px', textAlign: 'center' }}>{icon}</span>
                    <span style={{ flex: 1 }}>{label}</span>
                    <ChevronRight />
                </button>
            ))}
        </div>
    )
}