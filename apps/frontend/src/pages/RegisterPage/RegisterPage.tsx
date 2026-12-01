import type { FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import SectionHeader from '../../components/SectionHeader/SectionHeader';
import TextInput from '../../components/UI/inputs/TextInput/TextInput';
import Button from '../../components/UI/button/Button/Button';
import styles from './RegisterPage.module.scss';

function RegisterPage(){
    const navigate = useNavigate();

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        navigate('/choose-school');
    }

    return(
        <main className={styles.page}>
            <section className={styles.card}>
                <SectionHeader
                    className={styles.intro}
                    titleClassName={styles.heading}
                    title = "Начни свой путь"
                    description='Шаг 1 из 2 · Создание аккаунта'
                    level={1}
                />

                <form className={styles.form} onSubmit={handleSubmit}>
                    <TextInput
                        label='Имя'
                        name='name'
                        autoComplete='nickname'
                        required
                        maxLength={20}
                    />
                    <TextInput
                        label="Электронная почта"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                    />
                    <TextInput
                        label="Пароль"
                        name="password"
                        type="password"
                        autoComplete="new-password"
                        required
                        minLength={8}
                        hint="Не менее 8 символов"
                    />
                    <Button type="submit" fullWidth size="lg">
                        Продолжить
                    </Button>
                </form>
                <p className={styles.login}>
                    Уже есть аккаунт? <Link to="/login">Войти</Link>
                </p>
            </section>
        </main>
    );
}


export default RegisterPage;