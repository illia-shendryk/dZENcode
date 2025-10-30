import React from "react";
import "../../../styles/common/buttons/closeButton.scss"

interface CloseButtonProps {
    onClick: () => void;
}

const CloseButton: React.FC<CloseButtonProps> = ({ onClick }) => {
    const handleClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        onClick();
    };

    return (
        <button className="close-button" onClick={handleClick}>
            <svg>
                <use href="/sprite.svg#icon-close-line" />
            </svg>
        </button>
    );
};

export default CloseButton;