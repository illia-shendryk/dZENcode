import React from 'react';
import "../../../styles/layout/panelPageHeader.scss"
import type { ModeType } from '@/types/Types';
import { Mode } from '@/types/Constants';

interface PanelPageHeaderProps {
  title: string;
  count: number;
  handleAddClick?: (modalMode: ModeType) => void;
  showButton?: boolean;
}

const PanelPageHeader: React.FC<PanelPageHeaderProps> = ({
  title,
  count = 0,
  handleAddClick,
  showButton = true,
}) => {

  const onAddClick = () => {
    if (handleAddClick)
      handleAddClick(Mode.ARRIVAL);
  };

  return (
    <div className="panel-page-header">
      {showButton && (
        <button className="panel-page-header__add-button" onClick={onAddClick}>
          <svg className="panel-page-header__icon">
            <use href="/sprite.svg#icon-plus" />
          </svg>
        </button>
      )}
      <div className="panel-page-header__title">
        {title} / {count}
      </div>
    </div>
  );
};

export default PanelPageHeader;