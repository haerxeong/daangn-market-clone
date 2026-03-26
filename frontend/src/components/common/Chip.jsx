export default function Chip({ label, active, onClick }) {
    return (
        <button
            onClick={onClick}
            style={{
                flexShrink: 0,
                padding: '7px 14px',
                borderRadius: '20px',
                border: active ? 'none' : '1px solid #3a3a3a',
                backgroundColor: active ? '#f0f0f0' : 'transparent',
                color: active ? '#111' : '#aaa',
                fontSize: '13px',
                fontWeight: active ? '600' : '400',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                transition: 'all 0.15s',
            }}
        >
            {label}
        </button>
    )
}