import { dashboardData } from '../../data/dashboardData';

export default function LaunchPeak() {
  const { launch } = dashboardData;

  return (
    <section className="dashboard-section launch-peak-section">
      <div className="section-heading">
        <div>
          <span className="section-kicker">04 — ПИКОВЫЕ НАГРУЗКИ</span>
          <h2>Запуски меняют масштаб нагрузки</h2>
          <p>
            В дни живых запусков входящий поток существенно отличается
            от обычного ежедневного объёма.
          </p>
        </div>

        <div className="launch-duration">
          <strong>{launch.peakDurationDays}</strong>
          <span>дня повышенной<br />нагрузки обычно</span>
        </div>
      </div>

      <div className="launch-metrics">
        <article className="launch-metric">
          <span className="launch-metric-label">СРЕДНИЙ ПОТОК</span>
          <strong>{launch.averageContacts}</strong>
          <span className="launch-metric-caption">
            новых контактов за день
          </span>
        </article>

        <article className="launch-metric launch-metric-accent">
          <span className="launch-metric-label">ПИКОВЫЙ ПОТОК</span>
          <strong>{launch.peakContacts}</strong>
          <span className="launch-metric-caption">
            новых контактов за день
          </span>
        </article>

        <article className="launch-metric">
          <span className="launch-metric-label">ГОРЯЧИЕ ЗАЯВКИ</span>
          <strong>{launch.peakHotLeads}</strong>
          <span className="launch-metric-caption">
            максимум за день
          </span>
        </article>
      </div>

      <div className="launch-comparison">
        <div className="launch-comparison-heading">
          <strong>Масштаб пикового потока</strong>
          <span>Новые контакты за день</span>
        </div>

        <div className="launch-bar-row">
          <span>Средний день запуска</span>
          <div className="launch-bar-track">
            <div
              className="launch-bar launch-bar-average"
              style={{
                width: `${(launch.averageContacts / launch.peakContacts) * 100}%`,
              }}
            />
          </div>
          <strong>{launch.averageContacts}</strong>
        </div>

        <div className="launch-bar-row">
          <span>Пиковый день</span>
          <div className="launch-bar-track">
            <div
              className="launch-bar launch-bar-peak"
              style={{ width: '100%' }}
            />
          </div>
          <strong>{launch.peakContacts}</strong>
        </div>
      </div>

      <div className="launch-warning">
        <div className="launch-warning-icon">!</div>
      <div>
      <strong>Пиковую нагрузку необходимо планировать отдельно</strong>
        <p>
          Во время запусков поток может достигать 690 новых контактов
          за день. Для таких периодов стоит предусмотреть возможность
          временного усиления команды. Точное количество дополнительных
          менеджеров определить нельзя: нет данных о времени обработки
          одной заявки и почасовом распределении входящего потока.
        </p>
      </div>
    </div>
    </section>
  );
}