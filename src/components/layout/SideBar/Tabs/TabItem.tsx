import React from 'react'
import "../../../../styles/layout/tabItem.scss"
import type { TabsType } from '@/types/Types'

export interface TabItemProps {
    label: string
    labelKey: TabsType
    isActive?: boolean
    onClick?: () => void
}

const TabItem: React.FC<TabItemProps> = ({ label, isActive, onClick }) => {
    return (
        <div
            className={`tab-item ${isActive ? 'tab-item--active' : ''}`}
            onClick={onClick}
        >
            {label}
        </div>
    )
}

export default TabItem