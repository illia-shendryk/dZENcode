import React from 'react';
import "../../../styles/common/arrivals/arrivalTitle.scss";

interface ArrivalTitleProps {
    name: string;
}

const ArrivalTitle: React.FC<ArrivalTitleProps> = ({ name }) => {
    return (
        <div className="arrivals-title">
            {name}
        </div>
    );
};

export default ArrivalTitle;