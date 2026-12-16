import { useState } from 'react';
import { dashboardData } from '../../data/dashboardData';
import { calculateStaffing } from '../../utils/calculations';

export default function Recommendation() {
  const [isOpen, setIsOpen] = useState(false);

  const staffing = calculateStaffing();
  const { response, traffic } = dashboardData;

  return (
    <section className="dashboard-section recommendation-section">
      <div className="recommendation-header">
        <span className="section-kicker">05 — РЕШЕНИЕ ДЛЯ РУКОВОДСТВА</span>
        <span className="recommendation-status">ИТОГОВАЯ РЕКОМЕНДАЦИЯ</span>
      </div>

      <h2>
        Переходить к собственной команде
        <span> поэтапно</span>
      </h2>

      <p className="recommendation-lead">
        Текущая модель обработки обращений не обеспечивает необходимую
        скорость человеческого контакта. При этом растущий поток и
        необходимость обрабатывать обращения 7 дней в неделю требуют
        более управляемой модели продаж.
      </p>

      <button
        type="button"
        className="recommendation-toggle"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
      >
        {isOpen ? 'Скрыть рекомендацию' : 'Показать рекомендацию'}
        <span className={isOpen ? 'toggle-icon open' : 'toggle-icon'}>
          ↓
        </span>
      </button>

      {isOpen && (
        <div className="recommendation-content">
          <div className="recommendation-grid">
            <article className="recommendation-card">
              <span className="recommendation-number">01</span>
              <h3>Сформировать базовую команду</h3>
              <p>
                Ориентир — {staffing.managersPerShift} менеджеров в смене,
                {' '}{staffing.fiveDayStaff} сотрудников при графике 5/2.
                Для покрытия отпусков и отсутствий предусмотреть штат
                до {staffing.staffWithReserve} человек.
              </p>
            </article>

            <article className="recommendation-card">
              <span className="recommendation-number">02</span>
              <h3>Обеспечить вечернее покрытие</h3>
              <p>
                {traffic.eveningShare}% обращений поступают с {traffic.eveningStart}
                {' '}до {traffic.eveningEnd}. График собственной команды должен
                учитывать этот период, а не только стандартный рабочий день.
              </p>
            </article>

            <article className="recommendation-card">
              <span className="recommendation-number">03</span>
              <h3>Усилить человеческий контакт</h3>
              <p>
                Медианное первое касание — 8 ч 40 мин. Только
                {` ${response.answeredWithin15Minutes}%`} обращений получают ответ
                за 15 минут, а за 3 рабочих часа — {response.answeredWithin3Hours}%.
                В {response.automationFirstResponse}% случаев первым отвечает
                только автоматика. Нужно контролировать скорость подключения
                менеджера.
              </p>
            </article>

            <article className="recommendation-card">
              <span className="recommendation-number">04</span>
              <h3>Сохранить резерв на запуски</h3>
              <p>
                На время пиковых запусков предусмотреть возможность временного
                усиления команды. До накопления статистики разумно сохранить
                аутсорсинг как дополнительный ресурс.
              </p>
            </article>
          </div>

          <div className="recommendation-limitations">
            <div className="limitations-icon">i</div>
            <div>
              <strong>Ограничения анализа</strong>
              <ul>
                <li>
                  Нет стоимости аутсорсинга, зарплат, налогов и расходов на
                  собственный отдел. Поэтому финансовую окупаемость перехода
                  рассчитать нельзя.
                </li>
                <li>
                  Нет данных о времени обработки одной заявки и почасовом
                  распределении нагрузки. Точный дополнительный штат на запуски
                  определить невозможно.
                </li>
                <li>
                  Расчёт численности основан на допущении о 48 полезных часах
                  работы ежедневно и 7 полезных часах на менеджера за смену.
                </li>
              </ul>
            </div>
          </div>

          <div className="recommendation-conclusion">
            <span>ИТОГ</span>
            <strong>
              Собственная команда для постоянного потока + внешний ресурс
              для пиковых нагрузок.
            </strong>
          </div>
        </div>
      )}
    </section>
  );
}