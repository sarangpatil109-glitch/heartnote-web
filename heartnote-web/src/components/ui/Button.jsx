import React from 'react'
import './Button.css'

export default function Button({ children, variant = 'primary', size = 'md', onClick, href, className = '', ...props }) {
  const cls = `hn-btn hn-btn--${variant} hn-btn--${size} ${className}`

  if (href) {
    return <a href={href} className={cls} {...props}>{children}</a>
  }

  return (
    <button className={cls} onClick={onClick} {...props}>
      {children}
    </button>
  )
}
