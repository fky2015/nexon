import * as React from 'react'

import { FaArrowUp } from '@react-icons/all-files/fa/FaArrowUp'

const SCROLL_THRESHOLD = 300

export const BackToTop: React.FC = () => {
  const [isVisible, setIsVisible] = React.useState(false)

  const scrollToTop = React.useCallback(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })
  }, [])

  React.useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > SCROLL_THRESHOLD)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  if (!isVisible) {
    return null
  }

  return (
    <button
      type='button'
      onClick={scrollToTop}
      title='Back to top'
      aria-label='Back to top'
      style={{
        position: 'fixed',
        bottom: 24,
        right: 24,
        zIndex: 1000,
        width: 44,
        height: 44,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: '50%',
        border: 'none',
        background: 'rgba(0, 0, 0, 0.5)',
        color: '#fff',
        cursor: 'pointer',
        fontSize: 20,
        transition: 'opacity 0.2s ease-in-out'
      }}
    >
      <FaArrowUp />
    </button>
  )
}
