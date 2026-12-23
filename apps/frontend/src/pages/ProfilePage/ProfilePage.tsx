import { Link } from 'react-router-dom';
import { GearIcon } from '@phosphor-icons/react';
import SectionHeader from '../../components/SectionHeader/SectionHeader';
import dragonIcon from '../../assets/school-dragon.svg';
import styles from './ProfilePage.module.scss';

function ProfilePage(){
    return(
        <main className={styles.page}>
            <SectionHeader className={styles.header}
                title = "Профиль"
                level = {1}
                action={
                    <Link
                        to = "/settings"
                        className={styles.settings}
                        aria-label="Настройки"
                        >
                            <GearIcon size ={24}/>
                    </Link>
                }
            />
            <section className={styles.playerCard}>
                <div className={styles.emblem}>
                    {/* позже заменить на  иконку в зависимости от школы*/}
                    <img src={dragonIcon} alt="" />
                </div>

                <div>
                    <h2 className={styles.name}>Алексей</h2>
                    <p className={styles.school}>Ученик · Школа Дракона</p>
                </div>
            </section>

            <section className={styles.levelCard}>
                <div className={styles.levelHeading}>
                    <h2 className={styles.sectionTitle}>Уровень 4</h2>
                    <span>120 / 250 XP</span>
                </div>

                <progress
                    className={styles.experienceBar}
                    value={120}
                    max={250}
                    aria-label="Опыт до следующего уровня"
                />

                <dl className={styles.trainingSummary}>
                    <div>
                        <dt>Тренировки</dt>
                        <dd>12</dd>
                    </div>
                    <div>
                        <dt>Повторений</dt>
                        <dd>860</dd>
                    </div>
                    <div>
                        <dt>Серия</dt>
                        <dd>5 дней</dd>
                     </div>
                </dl>
            </section>

            <section className={styles.statsCard}>
                <h2 className={styles.sectionTitle}>Характеристики</h2>
                <p className={styles.empty}>Уровень каждого упражнения определяет урон в бою. Здесь появится его прогресс.</p>
                <dl className={styles.stats}>
                    {['Отжимания', 'Приседания', 'Пресс', 'Прыжки'].map((exercise) => (
                        <div className={styles.stat} key={exercise}>
                            <dt>{exercise}</dt><dd>—</dd>
                        </div>
                    ))}
                </dl>
            </section>

            <section className={styles.playerAchievement}>
                <h2 className={styles.sectionTitle}>Достижения</h2>
                <p className={styles.empty}>Здесь будут собраны награды за пройденные испытания и регулярные тренировки.</p>
            </section>

        </main>

    );
}

export default ProfilePage;
