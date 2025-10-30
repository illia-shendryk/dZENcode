import React from 'react';
import "../../styles/auth/authSwitch.scss";

interface AuthSwitchProps {
    question: string;
    actionText: string;
    onClick: () => void;
}

const AuthSwitch: React.FC<AuthSwitchProps> = ({ question, actionText, onClick }) => {
    return (
        <div className="auth-switch">
            {question}
            <div onClick={onClick} className="auth-switch__link">
                {actionText}
            </div>
        </div>
    );
};

export default AuthSwitch;