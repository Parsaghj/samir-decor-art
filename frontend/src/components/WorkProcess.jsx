import React from 'react';
import { t } from '../i18n/index.js';

const WorkProcess = () => {
  const steps = [
    {
      number: t('workProcess.step1.number'),
      title: t('workProcess.step1.title'),
      description: t('workProcess.step1.description')
    },
    {
      number: t('workProcess.step2.number'),
      title: t('workProcess.step2.title'),
      description: t('workProcess.step2.description')
    },
    {
      number: t('workProcess.step3.number'),
      title: t('workProcess.step3.title'),
      description: t('workProcess.step3.description')
    },
    {
      number: t('workProcess.step4.number'),
      title: t('workProcess.step4.title'),
      description: t('workProcess.step4.description')
    }
  ];

  return (
    <section className="work-process">
      <div className="container">
        <h2>{t('workProcess.title')}</h2>
        <div className="process-steps">
          {steps.map((step, index) => (
            <div key={index} className="process-step">
              <div className="step-number">{step.number}</div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkProcess;
