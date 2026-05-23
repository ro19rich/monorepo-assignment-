import { capitalize, formatDate } from '../../utils/src/index.js';
import { createCard } from '../../ui-component/src/index.js';
export function renderFeatureX() {
  const title = capitalize("system log panel");
  const today = formatDate(new Date());
  
  const mainContent = `
    <p><strong>Status:</strong> Active</p>
    <p>This is Feature X running smoothly, pulling components from our shared UI and Utility libraries.</p>
  `;

  return createCard(title, mainContent, `Generated on: ${today}`);
}