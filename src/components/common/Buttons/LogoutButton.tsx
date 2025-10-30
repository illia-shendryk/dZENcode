import React from 'react';
import { useNavigate } from 'react-router-dom';
import { logout } from '@/lib/api/authApi';
import "../../../styles/common/buttons/logoutButton.scss"
import { useTranslation } from 'react-i18next';

const LogoutButton: React.FC = () => {
    const { t } = useTranslation();
    const navigate = useNavigate();

    const handleLogout = async () => {
        // Получаем токен для logout API
        const token = localStorage.getItem('authToken');

        if (token) {
            try {
                await logout(token);
            } catch (error) {
                console.error('Logout error:', error);
            }
        }

        // Очищаем localStorage
        localStorage.removeItem('authToken');
        localStorage.removeItem('username');

        // Редиректим на страницу логина
        navigate('/login', { replace: true });
    };

    return (
        <button className="logout-button" onClick={handleLogout}>
            <svg>
                <use href="/sprite.svg#icon-logout" />
            </svg>

            <label>
                {t('common.logout')}
            </label>
        </button>
    )
};

export default LogoutButton;