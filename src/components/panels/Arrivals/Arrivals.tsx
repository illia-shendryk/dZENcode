import React, { useState, useEffect, lazy, Suspense } from 'react';
import { useAppSelector, useAppDispatch } from '../../../lib/redux/hooks';
import { fetchArrivals } from '../../../lib/redux/slices/arrivalsSlice';
import PanelPageHeader from '../../layout/Header/PanelPageHeader';
import "../../../styles/panels/arrivals/arrivals.scss"
import ArrivalsItems from './ArrivalsItems';
import type { Arrival, Product } from '@/types/Interfaces';
import type { ModeType } from '@/types/Types';
import { Mode } from '@/types/Constants';
import { useTranslation } from 'react-i18next';
import LoadingState from '@/components/common/State/LoadingState';

const Groups = lazy(() => import('../Groups/Groups'));

interface ArrivalsProps {
  handleAddClick: (modalMode: ModeType, arrival?: Arrival) => void;
  handleDeleteClick: (mode: ModeType, item: Arrival | Product) => void;
}

const Arrivals: React.FC<ArrivalsProps> = ({ handleAddClick, handleDeleteClick }) => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const { items: arrivals } = useAppSelector((state) => state.arrivals);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [isMounted, setIsMounted] = useState(false);
  const [selectedArrival, setSelectedArrival] = useState<Arrival | null>(null);

  useEffect(() => setIsMounted(true), []);

  useEffect(() => {
    if (arrivals.length === 0) {
      dispatch(fetchArrivals());
    }
  }, [dispatch, arrivals.length]);

  const handleSelectArrival = (id: number) => {
    if (selectedId === id) {
      handleCloseGroups();
      return;
    }

    const arrival = arrivals.find(a => a.id === id) || null;
    setSelectedArrival(arrival);
    setSelectedId(id);
  };

  const handleCloseGroups = () => {
    setSelectedArrival(null);
    setSelectedId(null);
  };

  const handleAddProduct = () => {
    if (selectedArrival) {
      handleAddClick(Mode.PRODUCT, selectedArrival);
    }
  };

  return (
    <div className="arrivals">
      <PanelPageHeader
        title={t('arrival.title')}
        count={isMounted ? arrivals.length : 0}
        handleAddClick={handleAddClick}
      />

      <div className="arrivals__content">
        <ArrivalsItems
          arrivals={isMounted ? arrivals : []}
          selectedId={selectedId}
          onSelectArrival={handleSelectArrival}
          handleDeleteClick={(arrival) => handleDeleteClick(Mode.ARRIVAL, arrival)}
        />

        {selectedId && selectedArrival && (
          <Suspense fallback={<LoadingState message={t('loading')} />}>
            <Groups
              selectedArrival={selectedArrival}
              onClose={handleCloseGroups}
              handleAddClick={handleAddProduct}
              handleDeleteClick={(product) => handleDeleteClick(Mode.PRODUCT, product)}
            />
          </Suspense>
        )}
      </div>
    </div>
  );
};

export default Arrivals;