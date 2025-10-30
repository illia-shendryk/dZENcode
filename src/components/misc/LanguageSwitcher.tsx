import React from 'react'
import "../../styles/misc/languageSwitcher.scss"
import i18n from '@/i18n'

const LanguageSwitcher: React.FC = () => {
    const changeLanguage = (lang: string) => {
        i18n.changeLanguage(lang)
    }

    return (
        <div className="language-switcher">
            <button
                className={i18n.language === 'ua' ? 'active' : ''}
                onClick={() => changeLanguage('ua')}
            >
                UA
            </button>
            <button
                className={i18n.language === 'en' ? 'active' : ''}
                onClick={() => changeLanguage('en')}
            >
                EN
            </button>
        </div>
    )
}

export default LanguageSwitcher