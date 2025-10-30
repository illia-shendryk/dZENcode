import React from "react";
import "../../styles/misc/connectedUsers.scss";
import { useAppSelector } from "@/lib/redux/hooks";

const ConnectedUsers: React.FC = () => {
    const onlineCount = useAppSelector((state) => state.ui.onlineUsersCount) || 0;

    return (
        <div className="connected-users">
            <div className="connected-users__count">
                {onlineCount}
            </div>
            <svg className="connected-users__icon">
                <use href="/sprite.svg#icon-users" />
            </svg>
        </div>
    );
};

export default ConnectedUsers;