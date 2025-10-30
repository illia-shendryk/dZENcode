import React from 'react';
import type { Arrival } from '../../../types/Interfaces';
import "../../../styles/panels/arrivals/arrivalsItems.scss"
import ArrivalsItemCard from './ArrivalsItemCard';
import EmptyState from '@/components/common/State/EmptyState';
import { useTranslation } from 'react-i18next';

interface ArrivalsItemsProps {
    arrivals: Arrival[];
    selectedId: number | null;
    onSelectArrival: (id: number) => void;
    handleDeleteClick: (arrival: Arrival) => void;
}

const ArrivalsItems: React.FC<ArrivalsItemsProps> = ({ arrivals, selectedId, onSelectArrival, handleDeleteClick }) => {
    const { t } = useTranslation();

    return (
        <div className="arrivals-items">
            {arrivals.length > 0 ? (
                arrivals.map((arrival) => (
                    <ArrivalsItemCard
                        key={arrival.id}
                        arrival={arrival}
                        isSelected={selectedId !== null}
                        isActive={selectedId === arrival.id}
                        onClick={() => onSelectArrival(arrival.id)}
                        handleDeleteClick={() => handleDeleteClick(arrival)}
                    />
                ))
            ) : (
                <EmptyState message={t("arrival.no_arrivals")} />
            )}
        </div>
    );
};

export default ArrivalsItems;