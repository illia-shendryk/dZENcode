import React from "react";
import "../../../styles/common/state/emptyState.scss";

interface EmptyStateProps {
    message: string;
}

const EmptyState: React.FC<EmptyStateProps> = ({ message }) => {
    return (
        <div className="empty-state">
            <div className="empty-state__icon">
                <svg>
                    <use href="/sprite.svg#icon-empty-box" />
                </svg>
            </div>

            <div className="empty-state__message">{message}</div>
        </div>
    );
};

export default EmptyState;