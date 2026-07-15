import './Main.css';

import {useEffect, useState} from 'react';

import cat from './images/cat.gif';

export const MainPage: React.FC = () => {
    const [currentDate, setCurrentDate] = useState('');

    useEffect(() => {
        const today = new Date().toLocaleDateString('en-US', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
        });

        setCurrentDate(today);
    }, []);

    return (
        <main className="main-page">
            <section className="welcome-block">
                <div className="welcome-text">
                    <p className="small-title">Практика 2026</p>
                    <h1 className="page-title">Главная страница проекта</h1>
                    <p className="page-text">
                        Это моя главная страница для учебного проекта на React. Я сделал простую верстку с помощью
                        JSX и CSS.
                    </p>
                </div>

                <div className="image-block">
                    <img className="main-image" src={cat} alt="Картинка для проекта"/>
                    <p className="date-text">Сегодня: {currentDate}</p>
                </div>
            </section>

            <section className="info-block">
                <article className="info-card">
                    <h2 className="card-title">О проекте</h2>
                    <p className="card-text">Страница сделана на React с обычными CSS стилями.</p>
                </article>

                <article className="info-card">
                    <h2 className="card-title">Что использовано</h2>
                    <p className="card-text">Я использовал flexbox, классы, семантические теги и небольшую анимацию.</p>
                </article>

                <article className="info-card">
                    <h2 className="card-title">Дата</h2>
                    <p className="card-text">Текущая дата выводится с помощью useState и useEffect.</p>
                </article>
            </section>
        </main>
    );
};
