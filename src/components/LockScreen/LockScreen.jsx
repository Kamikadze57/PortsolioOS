import React, { useState, useEffect } from "react";
import css from "./LockScreen.module.css";

const LockScreen = ({ onComplete }) => {
  const [time, setTime] = useState("");
  const [date, setDate] = useState("");
  const [isFormVisible, setIsFormVisible] = useState(false);

  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" }));
      setDate(now.toLocaleDateString("ru-RU", { weekday: "long", day: "numeric", month: "long" }));
    };

    updateDateTime();
    const timer = setInterval(updateDateTime, 60000);
    return () => clearInterval(timer);
  }, []);

  const handleScreenClick = () => {
    if (!isFormVisible) setIsFormVisible(true);
  };

  return (
    <main className={css.container} onClick={handleScreenClick}>
      {/* Отдельный изолированный фон для фикса бага с размытием */}
      <div className={`${css.background} ${isFormVisible ? css.blurred : ""}`} />

      {/* Экран часов (Заставка) */}
      {!isFormVisible && (
        <section className={css.clockContainer}>
          <h1 className={css.time}>{time}</h1>
          <p className={css.date}>{date}</p>
        </section>
      )}

      {/* Форма входа (Появляется после клика) */}
      {isFormVisible && (
        <section className={css.authContainer} onClick={(e) => e.stopPropagation()}>
          <article className={css.avatarBlock}>
            {/* Сюда ты можешь вставить свою крутую SVG. Сейчас здесь аккуратный дефолтный силуэт */}
            <svg viewBox="0 0 24 24" className={css.avatarSvg}>
              <path
                fill="currentColor"
                d="M12,4A4,4 0 0,1 16,8A4,4 0 0,1 12,12A4,4 0 0,1 8,8A4,4 0 0,1 12,4M12,14C16.42,14 20,15.79 20,18V20H4V18C4,15.79 7.58,14 12,14Z"
              />
            </svg>
          </article>

          {/* Текст в два ряда */}
          <h2 className={css.username}>Kamikadze57</h2>
          <p className={css.userStatus}>Администратор</p>

          {/* Форма авторизации */}
          <form
            className={css.form}
            onSubmit={(e) => {
              e.preventDefault();
              onComplete();
            }}
          >
            <input type="password" value="••••••••••••" readOnly className={css.passwordInput} />
            <button type="submit" className={css.loginButton}>
              Войти
            </button>
          </form>
        </section>
      )}
    </main>
  );
};

export default LockScreen;
