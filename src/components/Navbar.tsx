import { useState, useEffect } from 'react'
import '../styles/Navbar.css'

function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [isScrolled, setIsScrolled] = useState(false)

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen)
    }

    const closeMenu = () => {
        setIsMenuOpen(false)
    }

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20)
        }

        const handleClickOutside = (event: MouseEvent) => {
            const target = event.target as HTMLElement
            if (!target.closest('nav')) {
                setIsMenuOpen(false)
            }
        }

        window.addEventListener('scroll', handleScroll)
        document.addEventListener('click', handleClickOutside)

        return () => {
            window.removeEventListener('scroll', handleScroll)
            document.removeEventListener('click', handleClickOutside)
        }
    }, [])

    return (
        <nav className={isScrolled ? 'scrolled' : ''}>
            <div className="nav-container">
                <div className="logo">
                    <a href="#home" onClick={closeMenu}>Zidane Alfarizi</a>
                </div>

                <div className={`menu ${isMenuOpen ? 'active' : ''}`}>
                    <ul>
                        <li><a href="#home" onClick={closeMenu}>Home</a></li>
                        <li><a href="#courses" onClick={closeMenu}>Experience</a></li>
                        <li><a href="#tutors" onClick={closeMenu}>Education</a></li>
                        <li><a href="#partners" onClick={closeMenu}>Skills</a></li>
                        <li><a href="#contact" onClick={closeMenu}>Contact</a></li>
                        <li><a href="#" className="tbl-biru" onClick={closeMenu}>Download CV</a></li>
                    </ul>
                </div>

                <div
                    className={`hamburger ${isMenuOpen ? 'active' : ''}`}
                    onClick={toggleMenu}
                    role="button"
                    tabIndex={0}
                    aria-label="Toggle menu"
                >
                    <span></span>
                </div>
            </div>
        </nav>
    )
}

export default Navbar