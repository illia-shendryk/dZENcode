import React from 'react';
import "../../styles/auth/authButton.scss";
import { useTranslation } from 'react-i18next';

interface AuthButtonProps {
  text: string;
  isLoading?: boolean;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
}

const AuthButton: React.FC<AuthButtonProps> = ({
  text,
  isLoading = false,
  type = "submit",
  onClick,
  disabled = false,
}) => {
  const { t } = useTranslation();

  return (
    <button
      type={type}
      className="auth-button"
      onClick={onClick}
      disabled={isLoading || disabled}
    >
      {isLoading ? t("register.loading") : text}
    </button>
  );
};

export default AuthButton;