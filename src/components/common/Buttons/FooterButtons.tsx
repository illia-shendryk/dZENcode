import React from 'react';
import "../../../styles/common/buttons/footerButtons.scss"

interface FooterButtonsProps {
    cancelText: string;
    confirmText: string;
    onCancel: () => void;
    onConfirm: () => void;
    isLoading?: boolean;
}

const FooterButtons: React.FC<FooterButtonsProps> = ({
    cancelText,
    confirmText,
    onCancel,
    onConfirm,
    isLoading = false,
}) => {
    return (
        <div className="footer-buttons">
            <button className="footer-buttons__button--cancel" onClick={onCancel} disabled={isLoading}            >
                {cancelText}
            </button>
            <button className="footer-buttons__button--confirm" onClick={onConfirm} disabled={isLoading}            >
                {isLoading ? `${confirmText}...` : confirmText}
            </button>
        </div>
    );
};

export default FooterButtons;
