export const MonthNavigation = (months, selected, onChange) => `
  <div class="month-navigation">
    <span class="section-label">Archive</span>
    <div class="month-tabs">${months.map((month) => `<button class="month-tab ${month.id === selected ? 'active' : ''}" data-action="month" data-month="${month.id}" ${month.status === 'planned' ? 'disabled' : ''}>${month.label.replace(' 20', ' ’')}</button>`).join('')}</div>
  </div>
`;
