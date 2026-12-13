"use client"
import React from 'react'

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    className?: string;
}

function Input({ className = "", type = "text", ...props }: InputProps) {
    return (
        <div className={`${className} relative inp border-b border-foreground/30`}>
            <input
                type={type}
                {...props}
                className='outline-none w-full bg-transparent border-foreground/80 px-2 py-2 text-sm md:text-base placeholder:text-foreground/40'
            />
        </div>
    )
}

export default Input
