import React from 'react';
import ModalOverlay from './ModalOverlay';
import "../../../styles/common/modal/modalWrapper.scss";
import CloseButton from '../Buttons/CloseButton';

interface ModalWrapperProps {
    title?: string;
    isOpen: boolean;
    onClose: () => void;
    children: React.ReactNode;
    footer?: React.ReactNode;
}

const ModalWrapper: React.FC<ModalWrapperProps> = ({
    title,
    isOpen,
    onClose,
    children,
    footer,
}) => {
    return (
        <ModalOverlay isOpen={isOpen} onClose={onClose}>
            <div className="modal__content">
                <CloseButton onClick={onClose} />
                <div className="modal__header">
                    <div className="modal__title">{title}</div>
                </div>

                <div className="modal__body">{children}</div>

                {footer &&
                    <div className="modal__actions">
                        {footer}
                    </div>
                }
            </div>
        </ModalOverlay>
    );
};

export default ModalWrapper;