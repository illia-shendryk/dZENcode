import React from 'react'
import Tabs from './Tabs/Tabs'
import TabItem from './Tabs/TabItem'
import "../../../styles/layout/sideBar.scss"
import UserProfile from './UserProfile'
import { useTranslation } from 'react-i18next'
import type { TabsType } from '@/types/Types'
import { TabsEnum } from '@/types/Constants'

interface SideBarProps {
    onTabChange: (tab: TabsType) => void
    activeTab: TabsType
}

const SideBar: React.FC<SideBarProps> = ({ onTabChange, activeTab }) => {
    const { t } = useTranslation();
    return (
        <div className="sidebar">
            <UserProfile />

            <Tabs onTabChange={onTabChange} active={activeTab}>
                <TabItem labelKey={TabsEnum.ARRIVAL} label={t('tabs.arrival')} />
                <TabItem labelKey={TabsEnum.PRODUCT} label={t('tabs.products')} />
            </Tabs>
        </div>
    )
}

export default SideBar