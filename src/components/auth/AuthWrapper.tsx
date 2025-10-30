import React from "react";
import "../../styles/auth/authWrapper.scss";
import LanguageSwitcher from "../misc/LanguageSwitcher";

interface AuthWrapperProps {
    title: string;
    children: React.ReactNode;
}

const AuthWrapper: React.FC<AuthWrapperProps> = ({
    title,
    children
}) => {
    return (
        <div className="auth-screen">
            <div className="auth-screen__card">
                <div className="auth-screen__title">{title}</div>
                {children}
                <LanguageSwitcher />
            </div>
        </div>
    );
};

export default AuthWrapper;