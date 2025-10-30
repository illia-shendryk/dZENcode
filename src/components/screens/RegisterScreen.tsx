import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { register } from '@/lib/api/authApi';
import FormRow from '../common/Form/FormRow';
import TextInput from '../common/Inputs/TextInput';
import FormError from '../common/Form/FormError';
import { useTranslation } from 'react-i18next';
import AuthButton from '../auth/AuthButton';
import AuthWrapper from '../auth/AuthWrapper';
import AuthSwitch from '../auth/AuthSwitch';
import { toast } from 'react-toastify';

const RegisterScreen: React.FC = () => {
    const navigate = useNavigate();
    const { t } = useTranslation();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [confirm, setConfirm] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (password !== confirm) {
            setError(t("register.errors.passwords_mismatch"));
            return;
        }

        if (!username || !password) {
            setError(t("register.errors.fields_required"));
            return;
        }

        setIsLoading(true);

        try {
            await register(username, password);
            toast.success(t("register.success"));
            navigate('/login');
        } catch (err: any) {
            console.error('Registration error:', err);
            if (err.response?.status === 409) {
                setError(t("register.errors.user_exists"));
            } else {
                setError(t("register.errors.registration_failed"));
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <AuthWrapper title={t("register.title")}>
            <form onSubmit={handleSubmit}>
                <FormRow>
                    <TextInput
                        name="username"
                        type="text"
                        placeholder={t("register.username_placeholder")}
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        disabled={isLoading}
                    />
                </FormRow>

                <FormRow>
                    <TextInput
                        name="password"
                        type="password"
                        placeholder={t("register.password_placeholder")}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        disabled={isLoading}
                    />
                </FormRow>

                <FormRow>
                    <TextInput
                        name="confirm"
                        type="password"
                        placeholder={t("register.confirm_password_placeholder")}
                        value={confirm}
                        onChange={(e) => setConfirm(e.target.value)}
                        disabled={isLoading}
                    />
                </FormRow>

                <FormError message={error} />

                <AuthButton text={t("register.submit_button")} isLoading={isLoading} />
            </form>

            <AuthSwitch
                question={t("register.switch_text")}
                actionText={t("register.switch_link")}
                onClick={() => navigate('/login')}
            />
        </AuthWrapper>
    );
};

export default RegisterScreen;