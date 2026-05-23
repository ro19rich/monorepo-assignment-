import { capitalize } from '../../utils/src/index.js';
import { createCard } from '../../ui-component/src/index.js';

export function renderFeatureY() {
  const title = capitalize("analytics snapshot");
  
  const mainContent = `
    <div style="background: #e0f7fa; padding: 10px; border-radius: 4px;">
      <p style="margin: 0; color: #006064;"><strong>User Metrics:</strong> 1,240 active global sessions.</p>
    </div>
  `;

  return createCard(title, mainContent, "Data updates automatically every hour");
}