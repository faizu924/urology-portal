import React from 'react';
import { Inbox } from 'lucide-react';

export default function EmptyState({ title = 'No records found', subtitle = 'Try adjusting your filters or search query.' }) {
  return (
    <div style={{ padding: '44px 20px', textAlign: 'center', color: '#6b7280' }}>
      <Inbox size={34} style={{ marginBottom: 8, opacity: 0.55 }} />
      <div style={{ fontWeight: 600, fontSize: 14, color: '#374151' }}>{title}</div>
      <div style={{ fontSize: 12.5, marginTop: 4 }}>{subtitle}</div>
    </div>
  );
}
