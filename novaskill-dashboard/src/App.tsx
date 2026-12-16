import { useState } from 'react';
import './App.css';

import LeadsChart from './components/LeadsChart/LeadsChart';
import SalesFunnel from './components/SalesFunnel/SalesFunnel';
import TeamLoad from './components/TeamLoad/TeamLoad';
import LaunchPeak from './components/LaunchPeak/LaunchPeak';
import Recommendation from './components/Recommendation/Recommendation';

import { dashboardData } from './data/dashboardData';
import { calculateLeadGrowth } from './utils/calculations';

type Month = (typeof dashboardData.monthlyLeads)[number]['month'];

function App() {
  const [selectedMonth, setSelectedMonth] = useState<Month>('Август');

  const selectedData = dashboardData.monthlyLeads.find(
    (item) => item.month === selectedMonth,
  )!;

  const totalGrowth = calculateLeadGrowth();

  const juneContacts = dashboardData.monthlyLeads[0].contacts;

  const selectedGrowth =
    ((selectedData.contacts - juneContacts) / juneContacts) * 100;

  return (
    <main className="dashboard">
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark">N</span>
          <span>novaskill</span>
        </div>

        <div className="report-meta">
          <span className="report-label">УПРАВЛЕНЧЕСКАЯ АНАЛИТИКА</span>
          <span className="report-period">{dashboardData.meta.period}</span>
        </div>

        <div className="report-status">
          <span className="status-dot" />
          Аналитический отчёт
        </div>
      </header>

      <section className="hero">
        <div className="hero-content">
          <div className="eyebrow">
            <span className="eyebrow-line" />
            РЕШЕНИЕ ДЛЯ РУКОВОДСТВА
          </div>

          <h1>
            Собственный отдел
            <br />
            продаж <span>или аутсорсинг?</span>
          </h1>

          <p className="hero-description">
            Анализ нагрузки, скорости обработки обращений и необходимой
            численности команды NovaSkill за июнь — август 2026 года.
          </p>

          <div className="hero-conclusion">
            <div className="conclusion-icon">↗</div>
            <div>
              <span className="conclusion-label">
                ПРЕДВАРИТЕЛЬНАЯ РЕКОМЕНДАЦИЯ
              </span>
              <strong>Переходить к собственной команде поэтапно</strong>
              <p>
                Сначала сформировать базовую команду и проверить качество
                обработки обращений, сохранив возможность усиления на запусках.
              </p>
            </div>
          </div>
        </div>

        <div className="hero-side">
          <div className="hero-index">01 / 06</div>

          <div className="hero-visual">
            <div className="visual-orbit orbit-one" />
            <div className="visual-orbit orbit-two" />

            <div className="visual-core">
              <span>+{Math.round(totalGrowth.contactsGrowth)}%</span>
              <small>РОСТ ПОТОКА</small>
            </div>

            <div className="visual-caption">
              <span className="caption-dot" />
              Июнь → Август
            </div>
          </div>

          <div className="hero-side-note">
            Поток тёплых контактов почти удвоился за три месяца.
          </div>
        </div>
      </section>

      <section className="kpi-section">
        <div className="section-heading">
          <div>
            <span className="section-kicker">01 — КЛЮЧЕВЫЕ ПОКАЗАТЕЛИ</span>
            <h2>Что происходит сейчас</h2>
          </div>

          <div className="period-switcher">
            <span className="period-switcher-label">ПЕРИОД</span>

            <div className="period-switcher-buttons">
              {dashboardData.monthlyLeads.map((item) => (
                <button
                  key={item.month}
                  type="button"
                  className={`period-button ${
                    selectedMonth === item.month ? 'active' : ''
                  }`}
                  onClick={() => setSelectedMonth(item.month)}
                  aria-pressed={selectedMonth === item.month}
                >
                  {item.month}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="kpi-grid">
          <article className="kpi-card kpi-card-accent">
            <div className="kpi-top">
              <span>Тёплые контакты</span>
              <span className="kpi-number">01</span>
            </div>

            <strong className="kpi-value">{selectedData.contacts}</strong>

            <div className="kpi-bottom">
              {selectedMonth === 'Июнь' ? (
                <span>Базовый месяц</span>
              ) : (
                <>
                  <span className="kpi-trend">
                    ↗ +{Math.round(selectedGrowth)}%
                  </span>
                  <span>к июню</span>
                </>
              )}
            </div>
          </article>

          <article className="kpi-card">
            <div className="kpi-top">
              <span>Горячие заявки</span>
              <span className="kpi-number">02</span>
            </div>

            <strong className="kpi-value">{selectedData.hotLeads}</strong>

            <div className="kpi-bottom">
              <span>в среднем за день</span>
            </div>
          </article>
        </div>

        <div className="kpi-period-heading">
          <span className="section-kicker">ОБЩИЕ ПОКАЗАТЕЛИ</span>
          <h3>Характеристики всего периода</h3>
          <p>
            Показатели за июнь — август 2026 года, не зависят от выбранного
            месяца.
          </p>
        </div>

        <div className="kpi-grid kpi-grid-global">
          <article className="kpi-card">
            <div className="kpi-top">
              <span>Первое касание</span>
              <span className="kpi-number">03</span>
            </div>

            <strong className="kpi-value kpi-value-time">
              8<span>ч</span> 40<span>м</span>
            </strong>

            <div className="kpi-bottom">
              <span className="kpi-warning">Медианное время ответа</span>
            </div>
          </article>

          <article className="kpi-card">
            <div className="kpi-top">
              <span>Вечерний поток</span>
              <span className="kpi-number">04</span>
            </div>

            <strong className="kpi-value">
              {dashboardData.traffic.eveningShare}
              <span className="value-unit">%</span>
            </strong>

            <div className="kpi-bottom">
              <span>
                с {dashboardData.traffic.eveningStart} до{' '}
                {dashboardData.traffic.eveningEnd}
              </span>
            </div>
          </article>

          <article className="kpi-card">
            <div className="kpi-top">
              <span>Автоответ вместо человека</span>
              <span className="kpi-number">05</span>
            </div>

            <strong className="kpi-value">
              {dashboardData.response.automationFirstResponse}
              <span className="value-unit">%</span>
            </strong>

            <div className="kpi-bottom">
              <span className="kpi-warning">
                Без немедленного участия менеджера
              </span>
            </div>
          </article>
        </div>
      </section>

      <LeadsChart selectedMonth={selectedMonth} />

      <SalesFunnel />

      <TeamLoad />

      <LaunchPeak />

      <Recommendation />

      <footer className="dashboard-footer">
        <span>NovaSkill · Аналитический отчёт</span>
        <span>Данные за июнь — август 2026</span>
      </footer>
    </main>
  );
}

export default App;