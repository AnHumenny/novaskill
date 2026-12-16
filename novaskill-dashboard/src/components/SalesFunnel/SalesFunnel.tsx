import { useState } from 'react';
import { dashboardData } from '../../data/dashboardData';

const stages = [
  {
    key: 'startedDialogue',
    label: 'Начали диалог',
  },
  {
    key: 'orderedOrDeposited',
    label: 'Заказ / предоплата',
  },
  {
    key: 'fullyPaidWithin14Days',
    label: 'Полная оплата',
  },
] as const;

type FunnelType = 'warm' | 'hot';

export default function SalesFunnel() {
  const [activeFunnel, setActiveFunnel] = useState<FunnelType>('warm');

  const { warmContacts, hotLeads } = dashboardData.funnel;

  const isWarm = activeFunnel === 'warm';
  const values = isWarm ? warmContacts : hotLeads;

  const conversionDifference = (
    hotLeads.fullyPaidWithin14Days /
    warmContacts.fullyPaidWithin14Days
  ).toFixed(1);

  return (
    <section className="dashboard-section sales-funnel-section">
      <div className="section-heading">
        <div>
          <span className="section-kicker">02 — ЭФФЕКТИВНОСТЬ ПРОДАЖ</span>
          <h2>Качество входящего потока</h2>
          <p>
            Конверсия на каждом этапе воронки, на 100 обращений
            соответствующего типа.
          </p>
        </div>
      </div>

      <div className="funnel-switcher">
        <button
          className={isWarm ? 'funnel-switch active' : 'funnel-switch'}
          onClick={() => setActiveFunnel('warm')}
          type="button"
        >
          Тёплые контакты
        </button>

        <button
          className={!isWarm ? 'funnel-switch active' : 'funnel-switch'}
          onClick={() => setActiveFunnel('hot')}
          type="button"
        >
          Горячие заявки
        </button>
      </div>

      <div className="funnel-grid">
        <article className={`funnel-card funnel-${activeFunnel}`}>
          <div className="funnel-card-heading">
            <div>
              <span className="funnel-type">
                {isWarm ? '01 / ТЁПЛЫЙ ПОТОК' : '02 / ГОРЯЧИЙ ПОТОК'}
              </span>

              <h3>
                {isWarm ? 'Тёплые контакты' : 'Горячие заявки'}
              </h3>

              <p>
                {isWarm
                  ? '100 новых контактов'
                  : '100 заинтересованных заявок'}
              </p>
            </div>
          </div>

          <div className="funnel-stages">
            {stages.map((stage) => {
              const value = values[stage.key];

              return (
                <div className="funnel-stage" key={stage.key}>
                  <div className="funnel-stage-info">
                    <span>{stage.label}</span>
                    <strong>{value}%</strong>
                  </div>

                  <div className="funnel-track">
                    <div
                      className={`funnel-fill funnel-fill-${activeFunnel}`}
                      style={{ width: `${value}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="funnel-result">
            <span>Полная оплата за 14 дней</span>
            <strong>{values.fullyPaidWithin14Days}%</strong>
          </div>
        </article>
      </div>

      <div className="funnel-insight">
        <div className="funnel-insight-number">{conversionDifference}×</div>

        <div>
          <strong>Разница в конверсии полной оплаты</strong>
          <p>
            Горячие заявки дают существенно более высокий результат:
            43 полные оплаты против 7 на каждые 100 обращений.
          </p>
        </div>
      </div>
    </section>
  );
}