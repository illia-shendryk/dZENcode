import React from 'react';
import type { Arrival } from '@/types/Interfaces';
import ArrivalCount from '@/components/common/Arrivals/ArrivalCount';
import ArrivalTitle from '../../Arrivals/ArrivalTitle';

interface DeleteArrivalContentProps {
    arrival: Arrival | null;
}

const DeleteArrivalContent: React.FC<DeleteArrivalContentProps> = ({ arrival }) => {
    if (!arrival) return null;

    return (
        <>
            <ArrivalTitle name={arrival.name} />
            <ArrivalCount count={arrival.productCount} />
        </>
    );
};

export default DeleteArrivalContent;
