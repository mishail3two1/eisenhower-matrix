function Header({
  completedCount,
  totalCount,
  hideCompleted,
  onHideCompletedChange,
}) {
  return (
    <header className="header">
      <div className="header__text">
        <h1 className="header__title">Матрица Эйзенхауэра</h1>
        <p className="header__description">
          Распределяйте задачи по срочности и важности, чтобы сосредоточиться
          на главном.
        </p>
      </div>

      <div className="header__controls">
        <span className="header__counter">
          Выполнено: {completedCount} из {totalCount}
        </span>
        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={hideCompleted}
            onChange={(e) => onHideCompletedChange(e.target.checked)}
          />
          Скрыть выполненные
        </label>
      </div>
    </header>
  );
}

export default Header;