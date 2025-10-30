import React from 'react';
import type { Arrival } from '../../../types/Interfaces';
import DeleteButton from '../../common/Buttons/DeleteButton';
import "../../../styles/panels/arrivals/arrivalsItemCard.scss"
import PriceFormatter from '@/components/common/Formatter/PriceFormatter';
import DateFormatter from '@/components/common/Formatter/DateFormatter';
import ArrivalCount from '@/components/common/Arrivals/ArrivalCount';
import ArrivalTitle from '@/components/common/Arrivals/ArrivalTitle';

interface ArrivalsItemCardProps {
  arrival: Arrival;
  isSelected: boolean;
  isActive: boolean;
  onClick: () => void;
  handleDeleteClick: () => void;
}

const ArrivalsItemCard: React.FC<ArrivalsItemCardProps> = ({
  arrival,
  isSelected,
  isActive,
  onClick,
  handleDeleteClick
}) => {
  return (
    <div className="arrivals-item-card" onClick={onClick}    >
      {!isSelected &&
        <div className="arrivals-item-card__name">
          <ArrivalTitle name={arrival.name} />
        </div>
      }

      <div className="arrivals-item-card__info">
        <ArrivalCount count={arrival.productCount} />

        <DateFormatter ticks={arrival.date} />

        {!isSelected && (
          <PriceFormatter amountUAH={arrival.total} />
        )}

        {!isSelected &&
          <DeleteButton onClick={handleDeleteClick} />
        }

        {isActive && (
          <div className="arrivals-item-card__arrow">
            <svg className="arrow-icon">
              <use href="/sprite.svg#icon-arrow-right" />
            </svg>
          </div>
        )}
      </div>
    </div>
  );
};

export default ArrivalsItemCard;