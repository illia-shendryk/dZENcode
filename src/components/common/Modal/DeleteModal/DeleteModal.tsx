import React from 'react';
import "../../../../styles/common/modal/deleteModal.scss";
import ModalWrapper from '../ModalWrapper';
import FooterButtons from '../../Buttons/FooterButtons';
import { Mode } from '@/types/Constants';
import type { Arrival, Product } from '@/types/Interfaces';
import type { ModeType } from '@/types/Types';
import { useTranslation } from 'react-i18next';
import DeleteProductContent from './DeleteProductContent';
import DeleteArrivalContent from './DeleteArrivalContent';

interface DeleteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDelete: () => void;
  mode: ModeType;
  item?: Product | Arrival | null;
}

const DeleteModal: React.FC<DeleteModalProps> = ({
  isOpen,
  onClose,
  onDelete,
  mode,
  item,
}) => {
  const { t } = useTranslation();
  const title = mode === Mode.PRODUCT ? t('delete_modal.confirm_product') : t('delete_modal.confirm_arrival');

  return (
    <ModalWrapper
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      footer={
        <FooterButtons
          cancelText={t('common.cancel')}
          confirmText={t('common.delete')}
          onCancel={onClose}
          onConfirm={onDelete}
        />
      }
    >
      <div className="delete-modal__info">
        {mode === Mode.PRODUCT && <DeleteProductContent product={item as Product} />}
        {mode === Mode.ARRIVAL && <DeleteArrivalContent arrival={item as Arrival} />}
      </div>
    </ModalWrapper>
  );
};

export default DeleteModal;