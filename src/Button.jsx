import React from 'react'
import './Button.css'

const Button = ({
  children,
  text,
  icon,
  iconPosition = 'left', // 'left' or 'right'
  variant = 'primary', // 'primary', 'secondary', 'outline', 'ghost', 'danger'
  size = 'medium', // 'small', 'medium', 'large'
  disabled = false,
  onClick,
  type = 'button',
  className = '',
  ...props
}) => {
  const handleClick = (e) => {
    if (!disabled && onClick) {
      onClick(e)
    }
  }

  const buttonClasses = [
    'btn',
    `btn-${variant}`,
    `btn-${size}`,
    disabled && 'btn-disabled',
    className
  ].filter(Boolean).join(' ')

  const renderIcon = () => {
    if (!icon) return null
    
    // If icon is a string (like an emoji or icon class), render it directly
    if (typeof icon === 'string') {
      return <span className="btn-icon">{icon}</span>
    }
    
    // If icon is a React component/element, render it
    return <span className="btn-icon">{icon}</span>
  }

  const renderContent = () => {
    const content = text || children
    
    if (iconPosition === 'right') {
      return (
        <>
          {content && <span className="btn-text">{content}</span>}
          {renderIcon()}
        </>
      )
    }
    
    return (
      <>
        {renderIcon()}
        {content && <span className="btn-text">{content}</span>}
      </>
    )
  }

  return (
    <button
      type={type}
      className={buttonClasses}
      onClick={handleClick}
      disabled={disabled}
      aria-disabled={disabled}
      {...props}
    >
      {renderContent()}
    </button>
  )
}

export default Button

