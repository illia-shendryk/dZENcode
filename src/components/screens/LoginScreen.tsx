import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '@/lib/api/authApi';
import TextInput from '../common/Inputs/TextInput';
import FormRow from '../common/Form/FormRow';
import FormError from '../common/Form/FormError';
import { useTranslation } from 'react-i18next';
import AuthButton from '../auth/AuthButton';
import AuthWrapper from '../auth/AuthWrapper';
import AuthSwitch from '../auth/AuthSwitch';

const LoginScreen: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!username || !password) {
      setError(t("login.errors.required"));
      return;
    }

    setIsLoading(true);

    try {
      const response = await login(username, password);
      localStorage.setItem('authToken', response.token);
      localStorage.setItem('username', response.user.username);
      navigate('/', { replace: true });
    } catch (err: any) {
      console.error('Login error:', err);
      if (err.response?.status === 401) {
        setError(t("login.errors.invalid_credentials"));
      } else {
        setError(t("login.errors.login_failed"));
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthWrapper title={t("login.title")}>
      <form onSubmit={handleSubmit}>
        <FormRow>
          <TextInput
            name="username"
            type="text"
            placeholder={t("login.username_placeholder")}
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            disabled={isLoading}
          />
        </FormRow>

        <FormRow>
          <TextInput
            name="password"
            type="password"
            placeholder={t("login.password_placeholder")}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={isLoading}
          />
        </FormRow>

        <FormError message={error} />

        <AuthButton text={t("login.submit_button")} isLoading={isLoading} />
      </form>

      <AuthSwitch
        question={t("login.switch_question")}
        actionText={t("login.switch_action")}
        onClick={() => navigate('/register')}
      />
    </AuthWrapper>
  );
};

export default LoginScreen;