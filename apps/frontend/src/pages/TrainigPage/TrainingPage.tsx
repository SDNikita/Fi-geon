import Camera from '../../components/Camera';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeftIcon, ClockIcon, PauseIcon, PlayIcon } from '@phosphor-icons/react';
import IconButton from '../../components/UI/button/IconButton/IconButton';
import golem from '../../assets/enemies/golem-ice.png';
import styles from './TrainingPage.module.scss';

function TrainingPage() {
    const [paused, setPaused] = useState(false);
    const [seconds, setSeconds] = useState(0);
    const elapsedMilliseconds = useRef(0);

    useEffect(() => {
        if (paused) return;
        const startedAt = Date.now();
        const interval = window.setInterval(() => {
            const elapsed = Math.floor((elapsedMilliseconds.current + Date.now() - startedAt) / 1000);
            setSeconds(elapsed);
        }, 1000);
        return () => {
            window.clearInterval(interval);
            elapsedMilliseconds.current += Date.now() - startedAt;
        };
    }, [paused]);

    const time = `${Math.floor(seconds / 60).toString().padStart(2, '0')}:${(seconds % 60).toString().padStart(2, '0')}`;

    return (
        <main className={styles.page}>
            <header className={styles.header}>
                <Link to="/dungeon" className={styles.back}><ArrowLeftIcon size={20} />Подземелье</Link>
                <h1>Зал испытаний</h1>
                <IconButton
                    variant="ghost"
                    label={paused ? 'Продолжить тренировку' : 'Приостановить тренировку'}
                    onClick={() => setPaused((value) => !value)}
                >
                    {paused ? <PlayIcon size={22} /> : <PauseIcon size={22} />}
                </IconButton>
            </header>

            <div className={styles.battle}>
                <Camera paused={paused} />

                <section className={styles.enemy}>
                    <div className={styles.enemyHeading}>
                        <h2>Ледяной страж</h2>
                        <span>120 / 120 HP</span>
                    </div>
                    <progress className={styles.health} value={120} max={120}>120 / 120 HP</progress>
                    <div className={styles.weaknesses}>
                        <span>Слабости</span>
                        <span className={styles.badge}>Приседания ×1,5</span>
                        <span className={styles.badge}>Пресс ×1,3</span>
                    </div>
                    <p className={styles.resistance}>Устойчивость · Отжимания ×0,7</p>
                    <div className={styles.arena}>
                        <img src={golem} alt="Ледяной страж" />
                    </div>
                </section>
            </div>

            <footer className={styles.footer}>
                <span className={styles.timer}><ClockIcon size={20} />{time}{paused && ' · Пауза'}</span>
                <Link to="/dungeon" className={styles.finish}>Завершить</Link>
            </footer>
        </main>
    );
}

export default TrainingPage;
