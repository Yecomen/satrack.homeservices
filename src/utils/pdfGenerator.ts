import { Language, QuizResult, QuestionId } from '../types';
import { PROFILES, QUESTIONS } from '../data/content';

interface DownloadParams {
  result: QuizResult;
  answers: Record<QuestionId, string>;
  language: Language;
  cid: string;
}

export function generateAndDownloadReport({
  result,
  answers,
  language,
  cid
}: DownloadParams) {
  const profileData = PROFILES[result.profile];
  const isEs = language === 'es';

  const scoreColor =
  result.score >= 4 ? '#22c55e' : result.score >= 2.5 ? '#c9a227' : '#ef4444';
  const scoreColorLight =
  result.score >= 4 ?
  '#22c55e20' :
  result.score >= 2.5 ?
  '#c9a22720' :
  '#ef444420';
  const scoreColorMid =
  result.score >= 4 ?
  '#22c55e40' :
  result.score >= 2.5 ?
  '#c9a22740' :
  '#ef444440';
  const scorePercent = result.score / 5 * 100;
  const scoreLabel =
  result.score >= 4 ?
  isEs ?
  'Excelente' :
  'Excellent' :
  result.score >= 3 ?
  isEs ?
  'Bueno' :
  'Good' :
  result.score >= 2 ?
  isEs ?
  'Necesita mejoras' :
  'Needs improvement' :
  isEs ?
  'Crítico' :
  'Critical';

  // Donut ring gauge math (circle-based, much more reliable)
  const ringRadius = 80;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringStroke = ringCircumference * (scorePercent / 100);
  const ringGap = ringCircumference - ringStroke;

  // Build answers summary
  const answersSummary = QUESTIONS.map((q, i) => {
    const selected = q.options.find((o) => o.value === answers[q.id]);
    const bgColor = i % 2 === 0 ? '#1e2266' : '#1a1f5c';
    return `
      <tr style="background:${bgColor};">
        <td style="padding:12px 16px;color:#ffffff99;font-size:12px;font-weight:600;width:30px;vertical-align:top;">${i + 1}</td>
        <td style="padding:12px 8px;color:#ffffffcc;font-size:13px;line-height:1.4;">${q.text[language]}</td>
        <td style="padding:12px 16px;color:#c9a227;font-weight:600;font-size:13px;text-align:right;white-space:nowrap;vertical-align:top;">${selected?.label[language] || '—'}</td>
      </tr>
    `;
  }).join('');

  // Dispatch template
  const days = isEs ?
  ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'] :
  ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const fullDays = isEs ?
  ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'] :
  ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  // Daily dispatch detail template (for one day)
  const dailySlots = [
  { time: '8:00 AM', type: isEs ? 'Primera ruta' : 'First route' },
  { time: '9:30 AM', type: '' },
  { time: '11:00 AM', type: '' },
  { time: '12:30 PM', type: isEs ? 'Almuerzo / Buffer' : 'Lunch / Buffer' },
  { time: '2:00 PM', type: '' },
  { time: '3:30 PM', type: '' },
  { time: '5:00 PM', type: isEs ? 'Última ruta' : 'Last route' }];


  const dailyDetailRows = dailySlots.
  map((slot, i) => {
    const isBuffer = i === 3;
    const bgColor = isBuffer ?
    '#c9a22710' :
    i % 2 === 0 ?
    '#1e2266' :
    '#1a1f5c';
    const timeColor = isBuffer ? '#c9a227' : '#ffffff99';
    return `
      <tr style="background:${bgColor};">
        <td style="padding:10px 12px;border-bottom:1px solid #ffffff08;color:${timeColor};font-weight:700;font-size:12px;white-space:nowrap;width:75px;">${slot.time}</td>
        <td style="padding:10px 12px;border-bottom:1px solid #ffffff08;color:#ffffff40;font-size:12px;width:90px;">${isBuffer ? '—' : ''}</td>
        <td style="padding:10px 12px;border-bottom:1px solid #ffffff08;color:#ffffff40;font-size:12px;">${isBuffer ? isEs ? 'Buffer / Emergencias' : 'Buffer / Emergencies' : ''}</td>
        <td style="padding:10px 12px;border-bottom:1px solid #ffffff08;color:#ffffff40;font-size:12px;width:100px;">${slot.type}</td>
        <td style="padding:10px 12px;border-bottom:1px solid #ffffff08;width:30px;text-align:center;">
          ${isBuffer ? '🔒' : '<span style="display:inline-block;width:16px;height:16px;border:2px solid #ffffff20;border-radius:4px;"></span>'}
        </td>
      </tr>
    `;
  }).
  join('');

  // Weekly overview grid
  const weeklyRows = dailySlots.
  map((slot, i) => {
    const isBuffer = i === 3;
    const bgColor = isBuffer ?
    '#c9a22708' :
    i % 2 === 0 ?
    '#1e226680' :
    '#1a1f5c80';
    const cells = days.
    map(() => {
      if (isBuffer)
      return `<td style="padding:6px 4px;border:1px solid #ffffff08;text-align:center;color:#c9a22760;font-size:10px;">—</td>`;
      return `<td style="padding:6px 4px;border:1px solid #ffffff08;min-width:60px;"></td>`;
    }).
    join('');
    return `<tr style="background:${bgColor};"><td style="padding:6px 8px;border:1px solid #ffffff08;color:#ffffff60;font-size:11px;font-weight:600;white-space:nowrap;">${slot.time}</td>${cells}</tr>`;
  }).
  join('');

  const weeklyHeader = days.
  map(
    (d) =>
    `<th style="padding:8px 4px;border:1px solid #ffffff08;color:#c9a227;font-size:11px;font-weight:700;text-align:center;background:#1e2266;">${d}</th>`
  ).
  join('');

  // Score gauge SVG
  const gaugeAngle = scorePercent / 100 * 180;
  const gaugeEndX = 100 + 70 * Math.cos(Math.PI * (180 - gaugeAngle) / 180);
  const gaugeEndY = 90 - 70 * Math.sin(Math.PI * (180 - gaugeAngle) / 180);
  const largeArc = gaugeAngle > 180 ? 1 : 0;

  const html = `<!DOCTYPE html>
<html lang="${language}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Satrack - ${isEs ? 'Reporte de Scheduling' : 'Scheduling Report'}</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;900&display=swap" rel="stylesheet">
  <style>
    * { margin:0; padding:0; box-sizing:border-box; }
    body { font-family:'Inter',sans-serif; background:#0f1240; color:#fff; padding:0; }
    
    .page { max-width:850px; margin:0 auto; padding:0; }
    
    /* Cover */
    .cover { background:linear-gradient(135deg, #141852 0%, #1e2266 50%, #141852 100%); padding:60px 40px; text-align:center; position:relative; overflow:hidden; }
    .cover::before { content:''; position:absolute; top:-50%; right:-30%; width:500px; height:500px; background:radial-gradient(circle, #c9a22715 0%, transparent 70%); }
    .cover::after { content:''; position:absolute; bottom:-40%; left:-20%; width:400px; height:400px; background:radial-gradient(circle, #c9a22710 0%, transparent 70%); }
    .cover-content { position:relative; z-index:1; }
    .cover-brand { font-size:14px; font-weight:700; letter-spacing:4px; text-transform:uppercase; color:#c9a227; margin-bottom:8px; }
    .cover-title { font-size:32px; font-weight:900; margin-bottom:6px; }
    .cover-title span { color:#c9a227; }
    .cover-subtitle { font-size:14px; color:#ffffff60; margin-bottom:40px; }
    .cover-date { font-size:12px; color:#ffffff40; margin-top:40px; }
    .cover-id { font-size:11px; color:#ffffff30; margin-top:4px; }
    
    /* Gauge */
    .gauge-container { margin:0 auto 20px; width:200px; height:200px; position:relative; }
    .gauge-label { font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:2px; color:#ffffff60; margin-bottom:24px; }
    .gauge-ring { transform:rotate(-90deg); }
    .gauge-center { position:absolute; top:50%; left:50%; transform:translate(-50%,-50%); text-align:center; }
    .gauge-score-num { font-size:52px; font-weight:900; color:${scoreColor}; line-height:1; display:block; }
    .gauge-score-max { font-size:16px; color:#ffffff35; font-weight:600; display:block; margin-top:2px; }
    .gauge-status { display:inline-block; margin-top:16px; padding:8px 24px; border-radius:99px; font-size:12px; font-weight:700; text-transform:uppercase; letter-spacing:1.5px; background:${scoreColorLight}; color:${scoreColor}; border:1px solid ${scoreColor}30; }
    
    /* Sections */
    .section { padding:32px 40px; }
    .section-alt { background:#1a1f5c; }
    .section-divider { height:3px; background:linear-gradient(90deg, transparent, #c9a22740, transparent); }
    .section-header { display:flex; align-items:center; gap:10px; margin-bottom:20px; }
    .section-icon { width:32px; height:32px; border-radius:8px; background:#c9a22720; display:flex; align-items:center; justify-content:center; font-size:16px; flex-shrink:0; }
    .section-title { font-size:18px; font-weight:800; }
    .section-label { font-size:10px; font-weight:700; text-transform:uppercase; letter-spacing:2px; color:#ffffff50; }
    
    /* Profile */
    .profile-card { background:linear-gradient(135deg, #1e2266, #252b7a); border-radius:16px; padding:28px; border-left:4px solid #c9a227; position:relative; overflow:hidden; }
    .profile-card::after { content:''; position:absolute; top:0; right:0; width:150px; height:150px; background:radial-gradient(circle, #c9a22710 0%, transparent 70%); }
    .profile-name { font-size:24px; font-weight:800; margin:8px 0; position:relative; }
    .profile-desc { color:#ffffffb3; line-height:1.7; font-size:14px; position:relative; }
    
    /* Quick Wins */
    .win-card { background:linear-gradient(135deg, #ffffff08, #ffffff04); border:1px solid #ffffff12; border-radius:14px; padding:20px; margin-bottom:12px; display:flex; align-items:flex-start; gap:14px; }
    .win-number { width:28px; height:28px; border-radius:8px; background:#22c55e20; color:#22c55e; font-weight:800; font-size:13px; display:flex; align-items:center; justify-content:center; flex-shrink:0; }
    .win-text { color:#fff; font-weight:500; font-size:14px; line-height:1.6; }
    
    /* Action Plan */
    .action-item { display:flex; align-items:flex-start; gap:12px; padding:14px 0; border-bottom:1px solid #ffffff08; }
    .action-check { width:22px; height:22px; border:2px solid #c9a22760; border-radius:6px; flex-shrink:0; margin-top:1px; }
    .action-text { font-size:13px; color:#ffffffcc; line-height:1.5; }
    .action-text strong { color:#fff; }
    .action-priority { display:inline-block; padding:2px 8px; border-radius:4px; font-size:10px; font-weight:700; text-transform:uppercase; margin-left:8px; }
    .priority-high { background:#ef444420; color:#ef4444; }
    .priority-med { background:#c9a22720; color:#c9a227; }
    
    /* Tables */
    .table-container { border-radius:12px; overflow:hidden; border:1px solid #ffffff10; }
    
    /* Dispatch */
    .dispatch-day-header { background:linear-gradient(90deg, #c9a22720, transparent); padding:12px 16px; border-bottom:1px solid #ffffff10; }
    .dispatch-day-title { font-size:14px; font-weight:800; color:#c9a227; }
    .dispatch-cols { display:grid; grid-template-columns:75px 90px 1fr 100px 30px; font-size:11px; font-weight:700; color:#ffffff40; text-transform:uppercase; letter-spacing:1px; padding:8px 12px; background:#1e2266; border-bottom:1px solid #ffffff08; }
    
    /* Weekly Grid */
    .weekly-table { width:100%; border-collapse:collapse; }
    
    /* KPI Strip */
    .kpi-strip { display:grid; grid-template-columns:repeat(3, 1fr); gap:16px; margin-top:20px; }
    .kpi-card { background:#1e2266; border-radius:12px; padding:20px; text-align:center; border:1px solid #ffffff08; }
    .kpi-value { font-size:28px; font-weight:900; color:#c9a227; }
    .kpi-label { font-size:11px; color:#ffffff60; margin-top:4px; text-transform:uppercase; letter-spacing:1px; font-weight:600; }
    
    /* Footer */
    .footer { text-align:center; padding:32px 40px; border-top:1px solid #ffffff10; }
    .footer-brand { font-size:16px; font-weight:700; margin-bottom:4px; }
    .footer-brand span { color:#c9a227; }
    .footer-text { color:#ffffff40; font-size:11px; line-height:1.8; }
    .footer-text a { color:#c9a227; text-decoration:none; }
    
    /* Print */
    @media print {
      body { background:#0f1240 !important; -webkit-print-color-adjust:exact; print-color-adjust:exact; }
      .section { padding:24px 32px; }
      .cover { padding:40px 32px; }
    }
    @media (max-width:600px) {
      .section { padding:24px 20px; }
      .cover { padding:40px 20px; }
      .kpi-strip { grid-template-columns:1fr; }
      .dispatch-cols { font-size:10px; }
    }
  </style>
</head>
<body>
  <div class="page">
    
    <!-- ═══════ COVER ═══════ -->
    <div class="cover">
      <div class="cover-content">
        <div class="cover-brand">Satrack Home Services</div>
        <div class="cover-title">${isEs ? 'Reporte de' : 'Scheduling'} <span>${isEs ? 'Scheduling' : 'Report'}</span></div>
        <div class="cover-subtitle">${isEs ? 'Diagnóstico personalizado de tu operación de servicios' : 'Personalized diagnosis of your service operation'}</div>
        
        <!-- Score Gauge -->
        <div class="gauge-label">${isEs ? 'Tu Scheduling Health Score' : 'Your Scheduling Health Score'}</div>
        <div class="gauge-container">
          <svg width="200" height="200" viewBox="0 0 200 200" class="gauge-ring">
            <!-- Background ring -->
            <circle cx="100" cy="100" r="${ringRadius}" fill="none" stroke="#ffffff10" stroke-width="14"/>
            <!-- Score ring -->
            <circle cx="100" cy="100" r="${ringRadius}" fill="none" stroke="${scoreColor}" stroke-width="14" stroke-linecap="round" stroke-dasharray="${ringStroke.toFixed(1)} ${ringGap.toFixed(1)}" />
            <!-- Glow effect -->
            <circle cx="100" cy="100" r="${ringRadius}" fill="none" stroke="${scoreColorMid}" stroke-width="24" stroke-linecap="round" stroke-dasharray="${ringStroke.toFixed(1)} ${ringGap.toFixed(1)}" opacity="0.3"/>
          </svg>
          <div class="gauge-center">
            <span class="gauge-score-num">${result.score}</span>
            <span class="gauge-score-max">${isEs ? 'de' : 'of'} 5.0</span>
          </div>
        </div>
        <div class="gauge-status">${scoreLabel}</div>
        
        <div class="cover-date">${new Date().toLocaleDateString(language === 'es' ? 'es-US' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</div>
        ${cid !== 'unknown' ? `<div class="cover-id">ID: ${cid}</div>` : ''}
      </div>
    </div>
    
    <div class="section-divider"></div>
    
    <!-- ═══════ PROFILE ═══════ -->
    <div class="section">
      <div class="section-header">
        <div class="section-icon">👤</div>
        <div>
          <div class="section-label">${isEs ? 'Tu Perfil Operativo' : 'Your Operating Profile'}</div>
          <div class="section-title">${profileData.title[language]}</div>
        </div>
      </div>
      <div class="profile-card">
        <div class="profile-desc">${profileData.description[language]}</div>
      </div>
      
      <!-- KPI Estimates -->
      <div class="kpi-strip">
        <div class="kpi-card">
          <div class="kpi-value">${result.score >= 3 ? '~15%' : '~30%'}</div>
          <div class="kpi-label">${isEs ? 'Tiempo perdido estimado' : 'Est. wasted time'}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-value">${result.score >= 3 ? '$200' : '$500'}+</div>
          <div class="kpi-label">${isEs ? 'Pérdida semanal est.' : 'Est. weekly loss'}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-value">${result.score >= 4 ? '2' : result.score >= 2.5 ? '4' : '6'}+</div>
          <div class="kpi-label">${isEs ? 'Cambios diarios' : 'Daily changes'}</div>
        </div>
      </div>
    </div>
    
    <div class="section-divider"></div>
    
    <!-- ═══════ QUICK WINS ═══════ -->
    <div class="section section-alt">
      <div class="section-header">
        <div class="section-icon">⚡</div>
        <div>
          <div class="section-label">${isEs ? 'Acción inmediata' : 'Immediate action'}</div>
          <div class="section-title">${isEs ? 'Tus 2 Quick Wins' : 'Your 2 Quick Wins'}</div>
        </div>
      </div>
      ${result.quickWins[language].
  map(
    (win, i) => `
        <div class="win-card">
          <div class="win-number">${i + 1}</div>
          <div class="win-text">${win}</div>
        </div>
      `
  ).
  join('')}
    </div>
    
    <div class="section-divider"></div>
    
    <!-- ═══════ ACTION PLAN ═══════ -->
    <div class="section">
      <div class="section-header">
        <div class="section-icon">✅</div>
        <div>
          <div class="section-label">${isEs ? 'Plan de acción' : 'Action plan'}</div>
          <div class="section-title">${isEs ? 'Checklist de esta semana' : "This week's checklist"}</div>
        </div>
      </div>
      
      <div class="action-item">
        <div class="action-check"></div>
        <div class="action-text"><strong>${isEs ? 'Hoy:' : 'Today:'}</strong> ${result.quickWins[language][0]} <span class="action-priority priority-high">${isEs ? 'Alta' : 'High'}</span></div>
      </div>
      <div class="action-item">
        <div class="action-check"></div>
        <div class="action-text"><strong>${isEs ? 'Mañana:' : 'Tomorrow:'}</strong> ${result.quickWins[language][1]} <span class="action-priority priority-high">${isEs ? 'Alta' : 'High'}</span></div>
      </div>
      <div class="action-item">
        <div class="action-check"></div>
        <div class="action-text"><strong>${isEs ? 'Esta semana:' : 'This week:'}</strong> ${isEs ? 'Imprimir la plantilla de dispatch y usarla con el equipo.' : 'Print the dispatch template and use it with the team.'} <span class="action-priority priority-med">${isEs ? 'Media' : 'Medium'}</span></div>
      </div>
      <div class="action-item">
        <div class="action-check"></div>
        <div class="action-text"><strong>${isEs ? 'Esta semana:' : 'This week:'}</strong> ${isEs ? 'Revisar las respuestas del diagnóstico con tu equipo.' : 'Review the diagnosis answers with your team.'} <span class="action-priority priority-med">${isEs ? 'Media' : 'Medium'}</span></div>
      </div>
      <div class="action-item">
        <div class="action-check"></div>
        <div class="action-text"><strong>${isEs ? 'Próxima semana:' : 'Next week:'}</strong> ${isEs ? 'Medir si los Quick Wins redujeron cambios o no-shows.' : 'Measure if Quick Wins reduced changes or no-shows.'} <span class="action-priority priority-med">${isEs ? 'Media' : 'Medium'}</span></div>
      </div>
    </div>
    
    <div class="section-divider"></div>
    
    <!-- ═══════ ANSWERS ═══════ -->
    <div class="section section-alt">
      <div class="section-header">
        <div class="section-icon">📊</div>
        <div>
          <div class="section-label">${isEs ? 'Detalle' : 'Detail'}</div>
          <div class="section-title">${isEs ? 'Resumen de Respuestas' : 'Answers Summary'}</div>
        </div>
      </div>
      <div class="table-container">
        <table style="width:100%;border-collapse:collapse;">
          ${answersSummary}
        </table>
      </div>
    </div>
    
    <div class="section-divider"></div>
    
    <!-- ═══════ DISPATCH TEMPLATE - DAILY ═══════ -->
    <div class="section" style="page-break-before:always;">
      <div class="section-header">
        <div class="section-icon">📋</div>
        <div>
          <div class="section-label">${isEs ? 'Plantilla imprimible' : 'Printable template'}</div>
          <div class="section-title">${isEs ? 'Dispatch Board — Vista Diaria' : 'Dispatch Board — Daily View'}</div>
        </div>
      </div>
      <p style="color:#ffffff60;font-size:13px;margin-bottom:20px;line-height:1.6;">
        ${
  isEs ?
  'Imprime una copia por día. Llena la información de cada slot antes de las 7 AM. El slot de 12:30 PM está bloqueado como buffer para emergencias o retrasos.' :
  'Print one copy per day. Fill in each slot before 7 AM. The 12:30 PM slot is blocked as buffer for emergencies or delays.'}
      </p>
      
      <div class="table-container" style="margin-bottom:24px;">
        <div class="dispatch-day-header">
          <div class="dispatch-day-title">${
  isEs ? '📅 Día: ________________' : '📅 Day: ________________'}  &nbsp;&nbsp;&nbsp; ${isEs ? '👷 Técnico: ________________' : '👷 Technician: ________________'}</div>
        </div>
        <div class="dispatch-cols">
          <span>${isEs ? 'Hora' : 'Time'}</span>
          <span>${isEs ? 'Técnico' : 'Tech'}</span>
          <span>${isEs ? 'Cliente / Dirección' : 'Client / Address'}</span>
          <span>${isEs ? 'Servicio' : 'Service'}</span>
          <span>✓</span>
        </div>
        <table style="width:100%;border-collapse:collapse;">
          ${dailyDetailRows}
        </table>
        <div style="padding:12px 16px;background:#1e2266;border-top:1px solid #ffffff10;">
          <div style="display:flex;justify-content:space-between;color:#ffffff50;font-size:11px;">
            <span>${isEs ? 'Total trabajos: ____' : 'Total jobs: ____'}</span>
            <span>${isEs ? 'Completados: ____' : 'Completed: ____'}</span>
            <span>${isEs ? 'Cancelados: ____' : 'Cancelled: ____'}</span>
          </div>
        </div>
      </div>
      
      <div style="background:#c9a22710;border:1px solid #c9a22730;border-radius:10px;padding:14px 18px;display:flex;align-items:flex-start;gap:10px;">
        <span style="font-size:16px;">💡</span>
        <div style="font-size:12px;color:#ffffffb3;line-height:1.6;">
          <strong style="color:#c9a227;">${isEs ? 'Pro tip:' : 'Pro tip:'}</strong> 
          ${
  isEs ?
  'Bloquea siempre 1 slot como buffer. Los equipos que lo hacen reducen cambios de ruta en un 40% y mejoran la satisfacción del cliente.' :
  'Always block 1 slot as buffer. Teams that do this reduce route changes by 40% and improve customer satisfaction.'}
        </div>
      </div>
    </div>
    
    <div class="section-divider"></div>
    
    <!-- ═══════ WEEKLY OVERVIEW ═══════ -->
    <div class="section section-alt">
      <div class="section-header">
        <div class="section-icon">📆</div>
        <div>
          <div class="section-label">${
  isEs ? 'Vista semanal' : 'Weekly view'}</div>
          <div class="section-title">${isEs ? 'Resumen Semanal de Dispatch' : 'Weekly Dispatch Overview'}</div>
        </div>
      </div>
      <p style="color:#ffffff60;font-size:13px;margin-bottom:16px;">
        ${
  isEs ?
  'Usa esta vista para planificar la semana completa. Escribe iniciales del técnico + tipo de trabajo en cada celda.' :
  'Use this view to plan the full week. Write technician initials + job type in each cell.'}
      </p>
      <div class="table-container">
        <table class="weekly-table">
          <thead>
            <tr>
              <th style="padding:8px;border:1px solid #ffffff08;color:#ffffff40;font-size:11px;font-weight:700;background:#1e2266;">${
  isEs ? 'Hora' : 'Time'}</th>
              ${weeklyHeader}
            </tr>
          </thead>
          <tbody>
            ${weeklyRows}
          </tbody>
        </table>
      </div>
      <div style="margin-top:16px;display:grid;grid-template-columns:repeat(3,1fr);gap:8px;">
        <div style="background:#22c55e15;border-radius:8px;padding:8px 12px;text-align:center;">
          <span style="font-size:11px;color:#22c55e;font-weight:600;">${isEs ? '✓ Completado' : '✓ Completed'}</span>
        </div>
        <div style="background:#c9a22715;border-radius:8px;padding:8px 12px;text-align:center;">
          <span style="font-size:11px;color:#c9a227;font-weight:600;">${isEs ? '⏳ Pendiente' : '⏳ Pending'}</span>
        </div>
        <div style="background:#ef444415;border-radius:8px;padding:8px 12px;text-align:center;">
          <span style="font-size:11px;color:#ef4444;font-weight:600;">${isEs ? '✗ Cancelado' : '✗ Cancelled'}</span>
        </div>
      </div>
    </div>
    
    <div class="section-divider"></div>
    
    <!-- ═══════ FOOTER ═══════ -->
    <div class="footer">
      <div class="footer-brand">Satrack <span>Home Services</span></div>
      <div class="footer-text">
        ${isEs ? 'Reporte generado automáticamente' : 'Auto-generated report'} · ${new Date().toLocaleDateString(language === 'es' ? 'es-US' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' })}<br>
        <a href="https://satrack.com">satrack.com</a> · © ${new Date().getFullYear()} Satrack Inc.
      </div>
    </div>
    
  </div>
</body>
</html>`;

  // Create and trigger download
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `Satrack-Report-${new Date().toISOString().slice(0, 10)}.html`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}