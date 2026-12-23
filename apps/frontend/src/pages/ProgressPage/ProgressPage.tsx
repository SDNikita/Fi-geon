import { Link } from 'react-router-dom';
import SectionHeader from '../../components/SectionHeader/SectionHeader';
import styles from './ProgressPage.module.scss';

function ProgressPage() {
    return (
        <main className={styles.page}>
            <SectionHeader title="Прогресс" description="Тренировки и развитие упражнений" level={1} />
            <section className={styles.empty}>
                <h2>История тренировок</h2>
                <p>Здесь появятся результаты тренировок: повторения, пройденные комнаты и полученный опыт.</p>
                <Link to="/dungeon">Перейти в подземелье →</Link>
            </section>
        </main>
    );
}
export default ProgressPage;
