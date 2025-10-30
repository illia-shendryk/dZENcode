import React from 'react';
import '../../styles/screens/loadingScreen.scss';
import { useTranslation } from 'react-i18next';

const LoadingScreen: React.FC = () => {
    const { t } = useTranslation();
    return (
        <div className="loading-screen">
            <div className="loading-screen__text">{t('loading')}</div>
        </div>
    );
};

export default LoadingScreen;