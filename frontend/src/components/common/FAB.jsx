import { useState } from 'react'
import FABMenu from "./FABMenu.jsx";

export default function FAB() {
    const [open, setOpen] = useState(false)

    return (
        <>
            <button
                onClick={() => setOpen(true)}
                style={{
                    position: 'fixed',
                    bottom: '80px',
                    right: 'calc(50% - 215px + 16px)',
                    backgroundColor: '#ff7043',
                    color: 'white',
                    border: 'none',
                    borderRadius: '28px',
                    padding: '14px 20px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '15px',
                    fontWeight: '700',
                    cursor: 'pointer',
                    boxShadow: '0 4px 20px rgba(255,112,67,0.5)',
                    fontFamily: 'inherit',
                    zIndex: 90,
                    transition: 'transform .1s',
                }}
                onMouseDown={e => e.currentTarget.style.transform = 'scale(0.97)'}
                onMouseUp={e => e.currentTarget.style.transform = 'scale(1)'}
            >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <path d="M12 5v14M5 12h14" />
                </svg>
                글쓰기
            </button>

            {open && <FABMenu onClose={() => setOpen(false)} />}
        </>
    )
}