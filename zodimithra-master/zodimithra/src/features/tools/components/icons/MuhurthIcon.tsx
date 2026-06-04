export default function MuhurthIcon() {
    return (
        <svg 
            width="32" 
            height="32" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="#312c2a" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
        >
            {/* The Ring */}
            <circle cx="12" cy="15" r="7" />
            
            {/* The Diamond */}
            {/* Top part (trapezoid) */}
            <path 
                d="M10 3H14L16 7H8L10 3Z" 
                fill="#312c2a" 
                strokeWidth="0"
            />
            {/* Bottom part (triangle) */}
            <path 
                d="M8 7L12 12L16 7H8Z" 
                fill="#312c2a" 
                strokeWidth="0"
            />
        </svg>
    );
}
