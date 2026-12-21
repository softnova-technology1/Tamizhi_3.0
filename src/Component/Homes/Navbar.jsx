import { useState, useContext, useEffect, useRef } from 'react';
import styles from '../../Stylesheet/Navbar.module.css';
import { FaSearch } from 'react-icons/fa';
import { MdOutlineMenuOpen, MdPerson } from 'react-icons/md';
import { PenLine, LogOut, User } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Context } from '../../Context/contextApi';

const kings = ['chola', 'chera', 'pandyan', 'kalabhra', 'pallavas'];
const history = ['tamilagam', 'thamizhar', 'tamizh', 'brahmi'];
const searchTextContent = [
  'history',
  'kings',
  'war',
  'culture',
  'temple',
  'architecture',
  'historical_place',
  'poet',
  'books',
  'lord',
  'excavation',
  'mythology',
];

const Header = () => {
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [isSearchActive, setIsSearchActive] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const profileRef = useRef(null);
  const [category, setCategory] = useState({
    categorySelection: '',
    searchText: '',
  });

  const {
    language,
    changeLanguage,
    handleToken,
    findUser,
    findUserFunction,
    tokenContext,
  } = useContext(Context);

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setShowProfileMenu(false);
  }, [location.pathname]);

  useEffect(() => {
    function handleOutsideClick(e) {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setShowProfileMenu(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);





  const handleSelectAndClose = (name, value) => {
    handleCategorySelect(name, value);
    setShowMobileMenu(false);
  };

  function handleCategorySelect(id, value) {
    setCategory((pre) => ({ ...pre, [id]: value }));
    navigate(`${value}`);
  }

  function handleSearch(id, value) {
    setCategory((pre) => ({ ...pre, [id]: value }));
  }

  function handleLogOut() {
    localStorage.removeItem('token');
    handleToken(null);
    findUserFunction(null);
    setShowProfileMenu(false);
  }

  function handleClick(event) {
    const serachingText = category.searchText.trim().toLowerCase();

    if (category.categorySelection !== '' && serachingText === '') {
      navigate(category.categorySelection);
    }

    if (category.categorySelection !== '' && serachingText !== '') {
      if (category.categorySelection === '/subcategory/history') {
        let findText = history.find((item) => item === serachingText);
        if (!findText) {
          navigate(category.categorySelection);
        } else {
          navigate(`history/${serachingText}`);
        }
      } else if (category.categorySelection === '/subcategory/kings') {
        let findText = kings.find((item) => item === serachingText);
        if (!findText) {
          navigate(category.categorySelection);
        } else {
          navigate(`kings/${serachingText}`);
        }
      } else {
        navigate('/category');
      }
    }

    if (category.categorySelection === '' && serachingText !== '') {
      if (serachingText === 'history' || serachingText === 'kings') {
        navigate(`/subcategory/${serachingText}`);
      } else {
        let contentText = searchTextContent.find(
          (item) => item.toLowerCase() === serachingText.replace(/\s+/g, '_'),
        );
        let findings1 = kings.find((item) => item === serachingText);
        let findings2 = history.find((item) => item === serachingText);

        if (!contentText && !findings1 && !findings2) {
          navigate('/category');
        } else {
          if (findings2) {
            navigate(`/history/${serachingText}`);
          } else if (findings1) {
            navigate(`/kings/${serachingText}`);
          } else if (serachingText === 'books' || contentText === 'books') {
            navigate('/category-books');
          } else {
            navigate(`/${contentText || serachingText.replace(/\s+/g, '_')}`);
          }
        }
      }
    }
  }

  return (
    <>
      <header className={`${styles.headerWrapper} fixed-top`}>
        <div className={styles.topBar}>
          <div className={styles.leftTop}>
            <Link to="/" className={styles.logoLink} aria-label="Tamizhi Home" title="Home">
              <img
                src="https://tamizhiv2.s3.eu-north-1.amazonaws.com/tamizhi2-0/FINAL-LOGO.webp"
                alt="Tamizhi"
                className={styles.brandLogoImg}
              />
            </Link>
          </div>

          <ul className={styles.navLinks}>
            <li className={`${styles.navItem} ${location.pathname.startsWith('/category') ? styles.activeNavItem : ''}`}>
              <Link to="/category" onClick={(e) => {
                e.preventDefault();
                navigate('/category');
              }}>CATEGORY</Link>
            </li>
            <li className={`${styles.navItem} ${location.pathname === '/podcast' ? styles.activeNavItem : ''}`}>
              <Link to="/podcast">PODCAST</Link>
            </li>
            <li className={`${styles.navItem} ${location.pathname === '/about' ? styles.activeNavItem : ''}`}>
              <Link to="/about">ABOUT</Link>
            </li>
            <li className={`${styles.navItem} ${location.pathname === '/contact' ? styles.activeNavItem : ''}`}>
              <Link to="/contact">CONTACT</Link>
            </li>
          </ul>

          <div className={styles.searchContainer}>
            <input
              type="text"
              placeholder="Search articles, manuscripts..."
              className={styles.searchInput}
              onChange={(e) => handleSearch('searchText', e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleClick(e)}
            />

            <button className={styles.searchIcon} onClick={handleClick} aria-label="Search">
              <FaSearch size={16} />
            </button>
          </div>

          <div className={styles.actionButtons}>
            <Link to="/write" className={styles.writeBtn}>
              <PenLine size={15} />
              <span>TO WRITE</span>
            </Link>

            {tokenContext ? (
              <div className={styles.profileWrapper} ref={profileRef}>
                <button
                  type="button"
                  className={styles.profileAvatar}
                  aria-label="User profile"
                  aria-expanded={showProfileMenu}
                  title={findUser?.name || 'Profile'}
                  onClick={() => setShowProfileMenu((prev) => !prev)}
                >
                  <div className={styles.avatarImg}>
                    {findUser?.picture ? (
                      <img
                        src={findUser.picture}
                        alt={findUser.name || 'Profile'}
                        className={styles.avatarPhoto}
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <MdPerson />
                    )}
                  </div>
                </button>

                {showProfileMenu && (
                  <div className={styles.profileDropdown}>
                    <div className={styles.profileHeader}>
                      <div className={styles.profileName}>
                        {findUser?.name || 'Tamizhi Reader'}
                      </div>
                      {findUser?.email && (
                        <div className={styles.profileEmail}>{findUser.email}</div>
                      )}
                      {findUser?.authProvider && (
                        <span className={styles.profileBadge}>
                          {findUser.authProvider === 'google' ? 'Google Account' : 'Email Account'}
                        </span>
                      )}
                    </div>
                    <div className={styles.profileDivider} />
                    <Link
                      to="/profile"
                      className={styles.profileMenuItem}
                      onClick={() => setShowProfileMenu(false)}
                    >
                      <User size={15} />
                      <span>My Profile</span>
                    </Link>
                    <button
                      type="button"
                      className={`${styles.profileMenuItem} ${styles.profileLogoutItem}`}
                      onClick={handleLogOut}
                    >
                      <LogOut size={15} />
                      <span>Logout</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button className={styles.loginBtn} onClick={() => navigate('/login')}>LOGIN</button>
            )}

            <div className={styles.premiumLangSwitcher}>
              <button 
                className={`${styles.langTab} ${language === 'en' ? styles.langTabActive : ''}`} 
                onClick={() => changeLanguage('en')}
              >
                EN
              </button>
              <button 
                className={`${styles.langTab} ${language === 'ta' ? styles.langTabActive : ''}`} 
                onClick={() => changeLanguage('ta')}
              >
                தமிழ்
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className={styles.mobileHeader}>
        <div className={styles.singleBar}>
          <div className={styles.leftActions}>
            <MdOutlineMenuOpen
              className={styles.iconbar}
              onClick={() => setShowMobileMenu((prev) => !prev)}
            />
          </div>

          {!isSearchActive ? (
            <h1 className={styles.logo}>Tamizhi</h1>
          ) : null}

          <div className={`${styles.searchControl} ${isSearchActive ? styles.searchActive : ''}`}>
            {isSearchActive && (
              <input
                type="text"
                placeholder="Search..."
                autoFocus
                className={styles.animatedSearchInput}
                onBlur={() => !category.searchText && setIsSearchActive(false)}
                onChange={(e) => handleSearch('searchText', e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleClick(e)}
              />
            )}
            <button 
              className={styles.searchToggleBtn} 
              onClick={() => setIsSearchActive(!isSearchActive)}
            >
              <FaSearch size={20} />
            </button>
          </div>

          <div className={styles.rightActions}>
            <div className={styles.mobileLangSwitcher}>
              <div
                className={`${styles.langTabMobile} ${language === 'en' ? styles.activeTabMobile : ''}`}
                onClick={() => changeLanguage('en')}
              >
                EN
              </div>
              <div
                className={`${styles.langTabMobile} ${language === 'ta' ? styles.activeTabMobile : ''}`}
                onClick={() => changeLanguage('ta')}
              >
                தமிழ்
              </div>
            </div>
            
            <div className={styles.userLoginMobile} onClick={() => !tokenContext && navigate('/login')}>
              <MdPerson className={styles.iconuser} />
              {tokenContext ? (
                <span className={styles.logoutText} onClick={handleLogOut}>OUT</span>
              ) : (
                <span className={styles.loginText}>IN</span>
              )}
            </div>
          </div>

          {showMobileMenu && (
            <div className={styles.mobileMenuOverlay} onClick={() => setShowMobileMenu(false)}>
              <div className={styles.mobileMenuContent} onClick={(e) => e.stopPropagation()}>
                <div className={styles.mobileMenuHeader}>
                  <div className={styles.menuBrand}>
                    <span className={styles.brandMainTiny}>TAMIZHI</span>
                  </div>
                  <button className={styles.closeMenu} onClick={() => setShowMobileMenu(false)}>&times;</button>
                </div>
                
                <div className={styles.mobileNavLinksWrapper}>
                  <ul className={styles.mobileNavLinks}>
                    <li style={{"--i": 1}}><Link to="/" onClick={() => setShowMobileMenu(false)}><span>HOME</span></Link></li>
                    <li style={{"--i": 2}}><Link to="/category" onClick={() => setShowMobileMenu(false)}><span>CATEGORY</span></Link></li>
                    <li style={{"--i": 3}}><Link to="/podcast" onClick={() => setShowMobileMenu(false)}><span>PODCAST</span></Link></li>
                    <li style={{"--i": 4}}><Link to="/about" onClick={() => setShowMobileMenu(false)}><span>ABOUT</span></Link></li>
                    <li style={{"--i": 5}}><Link to="/contact" onClick={() => setShowMobileMenu(false)}><span>CONTACT</span></Link></li>
                  </ul>
                  
                  <div className={styles.mobileActions}>
                    <a href="/write" onClick={() => setShowMobileMenu(false)} className={styles.mobileWriteBtnModern}>
                      TO WRITE
                    </a>
                  </div>
                </div>

                <div className={styles.menuDividerModern}></div>
                
                <div className={styles.mobileCategoryHeaderModern}>EXPLORE BY ERA</div>
                <div className={styles.categoryGrid}>
                  <div className={styles.catItem} onClick={() => handleSelectAndClose('categorySelection', '/subcategory/history')}>History</div>
                  <div className={styles.catItem} onClick={() => handleSelectAndClose('categorySelection', '/subcategory/kings')}>Kings</div>
                  <div className={styles.catItem} onClick={() => handleSelectAndClose('categorySelection', '/war')}>War</div>
                  <div className={styles.catItem} onClick={() => handleSelectAndClose('categorySelection', '/culture')}>Culture</div>
                  <div className={styles.catItem} onClick={() => handleSelectAndClose('categorySelection', '/temple')}>Temple</div>
                  <div className={styles.catItem} onClick={() => handleSelectAndClose('categorySelection', '/architecture')}>Architecture</div>
                  <div className={styles.catItem} onClick={() => handleSelectAndClose('categorySelection', '/historical_place')}>Historical places</div>
                  <div className={styles.catItem} onClick={() => handleSelectAndClose('categorySelection', '/poet')}>Poet</div>
                  <div className={styles.catItem} onClick={() => handleSelectAndClose('categorySelection', '/category-books')}>Books</div>
                  <div className={styles.catItem} onClick={() => handleSelectAndClose('categorySelection', '/lord')}>Lord</div>
                  <div className={styles.catItem} onClick={() => handleSelectAndClose('categorySelection', '/excavation')}>Excavation</div>
                  <div className={styles.catItem} onClick={() => handleSelectAndClose('categorySelection', '/mythology')}>Mythology</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Header;
