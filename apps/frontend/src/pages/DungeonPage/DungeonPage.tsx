import { useNavigate } from "react-router-dom";
import { useState } from 'react';
import {
    BookOpenIcon,
    InfinityIcon,
    CalendarIcon,
    ArrowRightIcon,
} from '@phosphor-icons/react';

import SectionHeader from '../../components/SectionHeader/SectionHeader';
import Button from '../../components/UI/button/Button/Button';
import styles from './DungeonPage.module.scss';

type GameMode = 'story' | 'endless' | 'daily';
const modeDetails = {
    story: {
        title: 'Врата храма',
        description: 'Проходи комнаты и открывай историю подземелья.',
        progress: 'Глава 1 · Комната 3',
    },
    endless: {
        title: 'Волна за волной',
        description: 'Побеждай всё более сильных врагов и установи рекорд.',
        progress: 'Рекорд · 12 волн',
    },
    daily: {
        title: 'Испытание дня',
        description: 'Особый противник и новое испытание каждый день.',
        progress: 'Доступно сегодня',
    },
};
function DungeonPage(){
    const navigate = useNavigate();
    const [mode, setMode] = useState<GameMode>('story');

    const selectedMode = modeDetails[mode];
    
    return(
        <main className={styles.page}>
            <SectionHeader
                className={styles.header}
                title = "Подземелье"
                description="Выбери свой путь"
                level = {1}
                />

            <div className={styles.modes}>
                <button
                    type="button"
                    className={styles.mode}
                    data-selected={mode === 'story'}
                    onClick={() => setMode('story')}
                >
                    <BookOpenIcon size={48} />
                    <strong>Сюжетный</strong>
                    <span>Проходи комнаты и развивай навыки</span>
                </button>

                <button
                    type="button"
                    className={styles.mode}
                    data-selected={mode === 'endless'}
                    onClick={() => setMode('endless')}
                >
                    <InfinityIcon size={48} />
                    <strong>Бесконечный</strong>
                    <span>Побеждай волны и установи рекорд</span>
                </button>

                <button
                    type="button"
                    className={styles.daily}
                    data-selected={mode === 'daily'}
                    onClick={() => setMode('daily')}
                >
                    <CalendarIcon size={40} />

                    <span className={styles.dailyContent}>
                        <strong>Испытание дня</strong>
                        <span>Особый противник каждый день</span>
                    </span>
                </button>
            </div>

            <section className={styles.preview}>
                <h2 className={styles.title}>{selectedMode.title}</h2>
                <p>{selectedMode.description}</p>
            </section>

            <p className={styles.progress}>
                {selectedMode.progress}
            </p>

            <Button
                fullWidth
                size="lg"
                endIcon={<ArrowRightIcon size={24} />}
                onClick={() => navigate('/training')}
            >
                Начать
            </Button>
        </main>
    );
}

export default DungeonPage;