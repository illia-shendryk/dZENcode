import { lazy, Suspense, useState } from 'react'
import SideBar from '../components/layout/SideBar/SideBar'
import '../styles/pages/mainWindow.scss'
import warehouseImg from "../assets/images/warehouseImg.svg";
import RealTimeClock from '../components/misc/RealTimeClock'
import ConnectedUsers from '../components/misc/ConnectedUsers'
import type { Arrival, Product } from '../types/Interfaces'
import type { ModeType, TabsType } from '../types/Types'
import { Mode, TabsEnum } from '../types/Constants'
import { useAppDispatch } from '../lib/redux/hooks'
import { deleteProduct } from '../lib/redux/slices/productsSlice'
import { deleteArrival } from '../lib/redux/slices/arrivalsSlice'
import { useTranslation } from 'react-i18next'
import LogoutButton from '@/components/common/Buttons/LogoutButton'
import LanguageSwitcher from '@/components/misc/LanguageSwitcher'
import LoadingState from '@/components/common/State/LoadingState';

const Arrivals = lazy(() => import('../components/panels/Arrivals/Arrivals'));
const Products = lazy(() => import('../components/panels/Products/Products'));
const CreateProductModal = lazy(() => import('../components/common/Modal/CreateProductModal'));
const DeleteModal = lazy(() => import('../components/common/Modal/DeleteModal/DeleteModal'));

const MainWindow: React.FC = () => {
    const { t } = useTranslation();
    const dispatch = useAppDispatch();
    const [modalMode, setModalMode] = useState<ModeType>(Mode.PRODUCT);
    const [activeTab, setActiveTab] = useState<TabsType>(TabsEnum.ARRIVAL)
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

    const [selectedArrival, setSelectedArrival] = useState<Arrival | null>(null);
    const [selectedItem, setSelectedItem] = useState<Product | Arrival | null>(null);

    const renderContent = () => {
        switch (activeTab) {
            case TabsEnum.ARRIVAL:
                return <Arrivals handleAddClick={handleAddClick} handleDeleteClick={(mode, arrival) => handleDeleteClick(mode, arrival)} />
            case TabsEnum.PRODUCT:
                return <Products handleDeleteClick={(product) => handleDeleteClick(Mode.PRODUCT, product)} />
        }
    }

    const handleAddClick = (modalMode: ModeType, arrival?: Arrival) => {
        if (modalMode === Mode.PRODUCT && arrival) {
            setModalMode(Mode.PRODUCT);
            setSelectedArrival(arrival);
            setIsCreateModalOpen(true);
        } else {
            setModalMode(Mode.ARRIVAL);
            setSelectedArrival(null);
            setIsCreateModalOpen(true);
        }
    };

    const handleDeleteClick = (mode: ModeType, item: Product | Arrival) => {
        setModalMode(mode);
        setSelectedItem(item);
        setIsDeleteModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsCreateModalOpen(false);
        setIsDeleteModalOpen(false);
    };

    const handleDelete = async () => {
        if (!selectedItem || !selectedItem.id) return;

        try {
            if (modalMode === Mode.PRODUCT) {
                await dispatch(deleteProduct(selectedItem.id)).unwrap();
            } else {
                await dispatch(deleteArrival(selectedItem.id)).unwrap();
            }
        } catch (error) {
            console.error('Error while deleting:', error);
        } finally {
            handleCloseModal();
        }
    };

    return (
        <>
            <div className="main-window">
                <Suspense fallback={<LoadingState message={t('loading')} />}></Suspense>
                <div className="main-window__header">
                    <div className="logo">
                        <img className="logo__icon" src={warehouseImg} />
                        <div className="logo__text">{t('common.inventory')}</div>
                    </div>

                    <div className="header-controls">
                        <ConnectedUsers />
                        <RealTimeClock />
                        <LanguageSwitcher />
                        <LogoutButton />
                    </div>
                </div>

                <div className="main-window__body">
                    <SideBar onTabChange={setActiveTab} activeTab={activeTab} />
                    <div className="main-window__content">
                        <Suspense fallback={<LoadingState message={t('loading')} />}>
                            {renderContent()}
                        </Suspense>
                    </div>
                </div>

                <Suspense fallback={<LoadingState message={t('loading')} />}>
                    <CreateProductModal
                        isOpen={isCreateModalOpen}
                        onClose={handleCloseModal}
                        mode={modalMode}
                        selectedArrival={selectedArrival}
                    />

                    <DeleteModal
                        isOpen={isDeleteModalOpen}
                        onClose={handleCloseModal}
                        onDelete={handleDelete}
                        mode={modalMode}
                        item={selectedItem}
                    />
                </Suspense>
            </div>
        </>
    )
}

export default MainWindow
