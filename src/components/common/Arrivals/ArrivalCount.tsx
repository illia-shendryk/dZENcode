import React from 'react';
import { useTranslation } from 'react-i18next';
import "../../../styles/common/arrivals/arrivalCount.scss";

interface ArrivalCountProps {
    count: number;
}

const ArrivalCount: React.FC<ArrivalCountProps> = ({ count }) => {
    const { t } = useTranslation();

    return (
        <div className="arrivals-count">
            <div className="arrivals-count__icon-container">
                <svg className="arrivals-count__icon">
                    <use href="/sprite.svg#icon-list-round-bullet" />
                </svg>
            </div>

            <div className="arrivals-count__value">
                <div className="arrivals-count__number">
                    {count}
                </div>
                <div className="arrivals-count__label">
                    {t('arrival.products_count')}
                </div>
            </div>
        </div>
    );
};

export default ArrivalCount;