import React from "react";
import "../../../styles/common/buttons/deleteButton.scss"

interface DeleteButtonProps {
    onClick: () => void;
}

const DeleteButton: React.FC<DeleteButtonProps> = ({ onClick }) => {
    const handleClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        onClick();
    };

    return (
        <button className="delete-button" onClick={handleClick}>
            <svg className="delete-button__icon">
                <use href="/sprite.svg#icon-recycle" />
            </svg>
        </button>
    );
};

export default DeleteButton;