'use client';

import { useState, useEffect } from 'react';
import { useLanguage } from '@/lib/context';
import { Card } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { mockIncidents } from '@/lib/incidents';
import { formatTimeAgo } from '@/lib/date-utils';
import { AlertTriangle, TrendingUp, Zap } from 'lucide-react';

const incidentIcons: Record<string, string> = {
  kidnapping: '👤',
  robbery: '💰',
  suspicious: '👀',
  checkpoint: '🛑',
  fire: '🔥',
  accident: '🚗',
  assault: '⚡',
  patrol: '🚓',
};

const incidentEmojis: Record<string, string> = {
  kidnapping: 'Kidnapping Alert',
  robbery: 'Armed Robbery',
  suspicious: 'Suspicious Activity',
  checkpoint: 'Illegal Checkpoint',
  fire: 'Fire/Emergency',
  accident: 'Traffic Accident',
  assault: 'Assault',
  patrol: 'Police Patrol',
};

function getSeverityColor(severity: string): string {
  switch (severity) {
    case 'severe':
      return 'bg-red-100 text-red-800 border-red-300';
    case 'moderate':
      return 'bg-yellow-100 text-yellow-800 border-yellow-300';
    case 'low':
    default:
      return 'bg-green-100 text-green-800 border-green-300';
  }
}

function getSeverityIndicator(severity: string): React.ReactNode {
  switch (severity) {
    case 'severe':
      return <Zap className="h-4 w-4 text-red-600" />;
    case 'moderate':
      return <AlertTriangle className="h-4 w-4 text-yellow-600" />;
    case 'low':
    default:
      return <TrendingUp className="h-4 w-4 text-green-600" />;
  }
}

export function LiveFeed() {
  const { t } = useLanguage();
  const [displayIncidents, setDisplayIncidents] = useState(
    mockIncidents.slice(0, 8)
  );

  // Simulate live feed updates
  useEffect(() => {
    const interval = setInterval(() => {
      setDisplayIncidents((prevIncidents) => {
        const newIncidents = [...prevIncidents];
        // Rotate incidents to simulate live feed
        newIncidents.shift();
        if (mockIncidents.length > displayIncidents.length) {
          const newIndex =
            (mockIncidents.findIndex(
              (i) =>
                i.id === displayIncidents[displayIncidents.length - 1]?.id
            ) +
              1) %
            mockIncidents.length;
          newIncidents.push(mockIncidents[newIndex]);
        }
        return newIncidents;
      });
    }, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <Card className="border border-blue-200 bg-gradient-to-br from-slate-50 to-blue-50 overflow-hidden">
      <div className="p-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-lg flex items-center gap-2">
            <div className="h-2 w-2 bg-white rounded-full animate-pulse"></div>
            {t('feed.title') || 'Live Incident Feed'}
          </h3>
          <span className="text-xs opacity-90">
            {displayIncidents.length} active incidents
          </span>
        </div>
      </div>

      <ScrollArea className="h-80 sm:h-96">
        <div className="divide-y divide-blue-200">
          {displayIncidents.map((incident, index) => {
            const icon = incidentIcons[incident.type] || '⚠';
            const timeAgo = formatTimeAgo(incident.timestamp);

            return (
              <div
                key={incident.id}
                className={`p-4 border-l-4 transition-all hover:bg-white/50 ${
                  index === 0 ? 'bg-white/80' : 'bg-white/40'
                } ${
                  incident.severity === 'severe'
                    ? 'border-l-red-500'
                    : incident.severity === 'moderate'
                      ? 'border-l-yellow-500'
                      : 'border-l-green-500'
                }`}
              >
                <div className="flex items-start gap-3">
                  {/* Icon */}
                  <div className="text-2xl flex-shrink-0 mt-0.5">{icon}</div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold text-foreground text-sm">
                        {incidentEmojis[incident.type] ||
                          'Incident Alert'}
                      </h4>
                      <span
                        className={`text-xs font-medium px-2 py-1 rounded-full border ${getSeverityColor(
                          incident.severity
                        )}`}
                      >
                        {t(`incident.severity.${incident.severity}`) ||
                          incident.severity}
                      </span>
                    </div>

                    <p className="text-sm text-muted-foreground truncate">
                      📍 {incident.location}
                    </p>

                    <div className="flex items-center gap-4 mt-2 text-xs text-slate-500">
                      <span>⏱ {timeAgo}</span>
                      <span>👥 {incident.reports} reports</span>
                    </div>
                  </div>

                  {/* Severity indicator */}
                  <div className="flex-shrink-0">
                    {getSeverityIndicator(incident.severity)}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </ScrollArea>

      <div className="px-4 py-3 bg-white/50 border-t border-blue-200 text-center text-xs text-muted-foreground">
        Updates automatically • {t('feed.recentIncidents') || 'Recent Incidents'}
      </div>
    </Card>
  );
}
