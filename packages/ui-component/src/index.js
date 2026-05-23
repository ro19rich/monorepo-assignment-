// A reusable card component to display info clearly
export function createCard(title, content, footerText = "") {
  return `
    <div style="border: 2px solid #333; padding: 20px; border-radius: 8px; margin: 15px 0; font-family: Arial, sans-serif; background-color: #f9f9f9; box-shadow: 2px 2px 10px rgba(0,0,0,0.05);">
      <h3 style="margin-top: 0; color: #111; border-bottom: 1px solid #ddd; padding-bottom: 8px;">${title}</h3>
      <div style="color: #444; font-size: 14px; line-height: 1.6; margin-bottom: 15px;">${content}</div>
      ${footerText ? `<span style="color: #888; font-size: 11px; display: block; text-align: right;">${footerText}</span>` : ''}
    </div>
  `;
}