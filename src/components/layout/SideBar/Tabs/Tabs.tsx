import React, { useState, Children, cloneElement } from 'react'
import type { ReactElement } from 'react'
import type { TabItemProps } from './TabItem'
import "../../../../styles/layout/tabs.scss"
import type { TabsType } from '@/types/Types'

interface TabsProps {
    children: ReactElement<TabItemProps>[]
    onTabChange?: (tab: TabsType) => void
    active: string
}

const Tabs: React.FC<TabsProps> = ({ children, onTabChange, active }) => {
    const [activeTab, setActiveTab] = useState(active)

    const handleTabClick = (labelKey: TabsType) => {
        setActiveTab(labelKey)
        onTabChange?.(labelKey)
    }

    return (
        <div className="tabs">
            {Children.map(children, (child) =>
                cloneElement(child, {
                    isActive: child.props.labelKey === activeTab,
                    onClick: () => handleTabClick(child.props.labelKey),
                })
            )}
        </div>
    )
}

export default Tabs