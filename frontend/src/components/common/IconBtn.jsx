export default function IconBtn({ children, badge = false, onClick }) {
    return (
        <button
            onClick={onClick}
            style={{
                background: 'none',
                border: 'none',
                color: 'inherit',
                cursor: 'pointer',
                padding: '8px',
                position: 'relative',
            }}
        >
            {children}
            {badge && (
                <span
                    style={{
                        position: 'absolute',
                        top: '6px',
                        right: '6px',
                        width: '7px',
                        height: '7px',
                        borderRadius: '50%',
                        backgroundColor: '#ff7043',
                        border: '1.5px solid #1a1a1a',
                    }}
                />
            )}
        </button>
    )
}