export default function Hdr({ children, right }) {
    return (
        <header
            style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '14px 16px',
                position: 'sticky',
                top: 0,
                backgroundColor: '#1a1a1a',
                zIndex: 50,
                borderBottom: '1px solid #2a2a2a',
            }}
        >
            {children}
            <div style={{ display: 'flex', gap: '4px', color: '#f0f0f0' }}>{right}</div>
        </header>
    )
}