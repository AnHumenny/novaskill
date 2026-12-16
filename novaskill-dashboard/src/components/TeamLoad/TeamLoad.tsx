import { useState } from 'react';
import {
  calculateShiftLoad,
  calculateStaffing,
} from '../../utils/calculations';

export default function TeamLoad() {
  const [managers, setManagers] = useState(7);

  const load = calculateShiftLoad(managers);
  const staffing = calculateStaffing();

  const statusLabels = {
    deficit: 'Дефицит мощности',
    balance: 'Рабочий баланс',
    reserve: 'Есть резерв мощности',
  };

  const statusDescriptions = {
    deficit: `Команда не покрывает ежедневную потребность. Не хватает ${load.deficit} полезных часов.`,
    balance: 'Мощность команды практически соответствует текущей потребности.',
    reserve: `После покрытия потребности остаётся ${load.surplus} полезных часов резерва.`,
  };

  return (
    <section className="dashboard-section team-load-section">
      <div className="section-heading">
        <div>
          <span className="section-kicker">03 — ПЛАНИРОВАНИЕ КОМАНДЫ</span>
          <h2>Сколько менеджеров нужно?</h2>
          <p>
            Измените количество менеджеров в смене, чтобы оценить
            обеспеченность текущей нагрузки.
          </p>
        </div>
      </div>

      <div className="team-load-layout">
        <div className="team-calculator">
          <div className="calculator-label">
            <span>Менеджеров в смене</span>
            <strong>{managers}</strong>
          </div>

          <input
            className="team-slider"
            type="range"
            min="3"
            max="12"
            step="1"
            value={managers}
            onChange={(event) => setManagers(Number(event.target.value))}
            aria-label="Количество менеджеров в смене"
          />

          <div className="slider-labels">
            <span>3 менеджера</span>
            <span>12 менеджеров</span>
          </div>

          <div className={`load-status status-${load.status}`}>
            <span className="load-status-dot" />
            <strong>{statusLabels[load.status]}</strong>
          </div>

          <p className="load-description">
            {statusDescriptions[load.status]}
          </p>

          <div className="load-metrics">
            <div>
              <span>Потребность</span>
              <strong>{load.demand} ч</strong>
            </div>
            <div>
              <span>Мощность команды</span>
              <strong>{load.capacity} ч</strong>
            </div>
            <div>
              <span>Загрузка</span>
              <strong>{Math.round(load.utilization)}%</strong>
            </div>
          </div>

          <div className="capacity-visual">
            <div className="capacity-visual-heading">
              <span>Обеспечение нагрузки</span>
              <strong>{Math.round(load.utilization)}%</strong>
            </div>

            <div className="capacity-track">
              <div
                className={`capacity-fill capacity-${load.status}`}
                style={{ width: `${Math.min(load.utilization, 100)}%` }}
              />
            </div>
          </div>

          <button
            className="reset-calculator"
            type="button"
            onClick={() => setManagers(staffing.managersPerShift)}
          >
            Вернуть рекомендуемое значение
          </button>
        </div>

        <div className="team-staffing">
          <span className="section-kicker">РАСЧЁТ ШТАТА</span>
          <h3>Сколько сотрудников нанимать</h3>

          <div className="staffing-option">
            <div>
              <strong>{staffing.sixDayStaff}</strong>
              <span>График 6/1</span>
            </div>
            <small>Без дополнительного резерва</small>
          </div>

          <div className="staffing-option">
            <div>
              <strong>{staffing.fiveDayStaff}</strong>
              <span>График 5/2</span>
            </div>
            <small>Базовая численность</small>
          </div>

          <div className="staffing-option staffing-option-highlight">
            <div>
              <strong>{staffing.staffWithReserve}</strong>
              <span>Штат с резервом</span>
            </div>
            <small>Дополнительные 20%</small>
          </div>

          <div className="staffing-note">
            Расчёт основан на потребности в {load.demand} полезных часах
            ежедневно и 7 полезных часах на одного менеджера за смену.
          </div>
        </div>
      </div>
    </section>
  );
}