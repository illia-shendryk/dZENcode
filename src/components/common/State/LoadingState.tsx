import React from "react";
import "../../../styles/common/state/loadingState.scss";

interface LoadingStateProps {
    message: string;
}

const LoadingState: React.FC<LoadingStateProps> = ({ message }) => {
    return (
        <div className="loading-state">
            <svg className="loading-state__svg" viewBox="0 0 50 50">
                <circle
                    className="loading-state__circle"
                    cx="25"
                    cy="25"
                    r="20"
                    fill="none"
                    strokeWidth="5"
                />
            </svg>

            <div className="loading-state__message">{message}</div>
        </div>
    );
};

export default LoadingState;