import React from 'react';
import "../../../styles/panels/groups/groupsDetailItem.scss"
import DateFormatter from '@/components/common/Formatter/DateFormatter';
import PriceFormatter from '@/components/common/Formatter/PriceFormatter';
import ProductRowTitle from '@/components/common/Products/ProductRowTitle';
import ProductRowCategory from '@/components/common/Products/ProductRowCategory';
import DeleteButton from '@/components/common/Buttons/DeleteButton';

interface GroupsDetailItemProps {
    name: string;
    category: string;
    date: number;
    price: number;
    onDelete: () => void;
}

const GroupsDetailItem: React.FC<GroupsDetailItemProps> = ({
    name,
    category,
    date,
    price,
    onDelete
}) => {
    return (
        <div className="groups-detail-item">
            <ProductRowTitle name={name} category={category} />
            <ProductRowCategory category={category} />
            <DateFormatter ticks={date} />
            <PriceFormatter amountUAH={price} />
            <DeleteButton onClick={onDelete} />
        </div>
    );
};

export default GroupsDetailItem;