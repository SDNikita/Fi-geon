import type { FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import SectionHeader from '../../components/SectionHeader/SectionHeader';
import TextInput from '../../components/UI/inputs/TextInput/TextInput';
import Button from '../../components/UI/button/Button/Button';
import styles from './LoginPage.module.scss';

function LoginPage(){
    
    const navigate = useNavigate();

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        navigate('/training');
    }


    return(
        <main className={styles.page}>
            <div className={styles.layout}>

                <section className={styles.card}>
                    <SectionHeader
                        title="Войти в игру"
                        level={1}
                    />
                    <form className={styles.form} onSubmit={handleSubmit}>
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
                    </form>
                    <Button type="submit" fullWidth size="lg">
                        Продолжить
                    </Button>
                </section>
            </div>

        </main>
    );

}

export default LoginPage;