'use client';

import { useState, useEffect } from 'react';
import { useLanguage } from '@/lib/context';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { mockIncidents, timeAgo, getSeverityColor, getIncidentIcon } from '@/lib/incidents';
import { AlertCircle, MapPin, Clock } from 'lucide-react';

export default function MapPage() {
  const { t } = useLanguage();
  const [incidents, setIncidents] = useState(mockIncidents);
  const [selectedIncident, setSelectedIncident] = useState<typeof mockIncidents[0] | null>(null);
  const [filter, setFilter] = useState('all');

  const filteredIncidents = filter === 'all' 
    ? incidents 
    : incidents.filter(i => i.type === filter);

  const severityColorMap = {
    low: '#28A745',
    moderate: '#FFC107',
    severe: '#DC3545',
  };

  return (
    <main className="min-h-screen bg-background py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">{t('map.title')}</h1>
          <p className="text-lg text-muted-foreground">
            Real-time incident monitoring for Southeast Nigeria
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3 mb-8">
          {/* Map Area */}
          <div className="lg:col-span-2">
            <Card className="h-96 lg:h-full min-h-96 relative overflow-hidden bg-gradient-to-br from-blue-100 to-green-100 flex items-center justify-center">
              {/* Interactive Map Placeholder */}
              <div className="absolute inset-0">
                {/* Grid background */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(200,200,200,.1)_1px,transparent_1px),linear-gradient(90deg,rgba(200,200,200,.1)_1px,transparent_1px)] bg-[size:40px_40px]"></div>

                {/* Simulated map with pins */}
                <div className="relative w-full h-full">
                  {/* Display incidents as pins */}
                  {filteredIncidents.map((incident) => {
                    // Normalize coordinates to fit in the container (roughly)
                    const x = ((incident.lng - 6.5) / 2) * 100 + 50;
                    const y = ((incident.lat - 5.2) / 1.5) * 100 + 50;
                    const color = severityColorMap[incident.severity];

                    return (
                      <button
                        key={incident.id}
                        onClick={() => setSelectedIncident(incident)}
                        className="absolute transform -translate-x-1/2 -translate-y-1/2 focus:outline-none group"
                        style={{
                          left: `${Math.max(5, Math.min(95, x))}%`,
                          top: `${Math.max(5, Math.min(95, y))}%`,
                        }}
                      >
                        <div
                          className="w-6 h-6 rounded-full animate-pulse border-2 border-white shadow-lg hover:scale-125 transition-transform"
                          style={{ backgroundColor: color }}
                        ></div>
                        <div className="absolute top-8 left-1/2 transform -translate-x-1/2 bg-slate-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                          {getIncidentIcon(incident.type)} {incident.type}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Map Legend */}
              <div className="absolute bottom-4 left-4 bg-white rounded-lg p-3 shadow-md">
                <div className="text-xs font-semibold mb-2">Legend</div>
                <div className="space-y-1 text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    <span>Safe</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <span>Caution</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <span>Danger</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Side Panel */}
          <div className="lg:col-span-1">
            <Card className="p-6 h-96 lg:h-full overflow-y-auto">
              <div className="mb-4">
                <label className="text-sm font-semibold mb-2 block">
                  {t('map.filter')}
                </label>
                <Select value={filter} onValueChange={setFilter}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">{t('map.allTypes')}</SelectItem>
                    <SelectItem value="kidnapping">
                      {t('incident.types.kidnapping')}
                    </SelectItem>
                    <SelectItem value="robbery">
                      {t('incident.types.robbery')}
                    </SelectItem>
                    <SelectItem value="checkpoint">
                      {t('incident.types.checkpoint')}
                    </SelectItem>
                    <SelectItem value="accident">
                      {t('incident.types.accident')}
                    </SelectItem>
                    <SelectItem value="suspicious">
                      {t('incident.types.suspicious')}
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-3">
                <div className="text-sm font-semibold">
                  {t('map.incidents')} ({filteredIncidents.length})
                </div>

                {filteredIncidents.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <p>{t('map.noIncidents')}</p>
                  </div>
                ) : (
                  filteredIncidents.map((incident) => (
                    <button
                      key={incident.id}
                      onClick={() => setSelectedIncident(incident)}
                      className={`w-full text-left p-3 rounded-lg border-2 transition-all ${
                        selectedIncident?.id === incident.id
                          ? 'bg-blue-50 border-blue-500'
                          : 'bg-slate-50 border-border hover:border-primary'
                      }`}
                    >
                      <div className="flex items-start gap-2 mb-1">
                        <div
                          className="w-3 h-3 rounded-full mt-1 flex-shrink-0"
                          style={{
                            backgroundColor: severityColorMap[incident.severity],
                          }}
                        ></div>
                        <div className="flex-1 min-w-0">
                          <div className="font-semibold text-sm capitalize">
                            {getIncidentIcon(incident.type)} {incident.type}
                          </div>
                          <div className="text-xs text-muted-foreground truncate">
                            {incident.location}
                          </div>
                        </div>
                      </div>
                      <div className="text-xs text-muted-foreground flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {timeAgo(incident.timestamp)}
                      </div>
                    </button>
                  ))
                )}
              </div>
            </Card>
          </div>
        </div>

        {/* Selected Incident Detail */}
        {selectedIncident && (
          <Card className="p-8 mb-8 border-l-4" style={{ borderLeftColor: severityColorMap[selectedIncident.severity] }}>
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <h2 className="text-2xl font-bold mb-2 capitalize flex items-center gap-2">
                  <span>{getIncidentIcon(selectedIncident.type)}</span>
                  {selectedIncident.type}
                </h2>
                <div className="space-y-3">
                  <div>
                    <div className="text-xs font-semibold text-muted-foreground mb-1">
                      {t('incident.location')}
                    </div>
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 mt-0.5 text-slate-500 flex-shrink-0" />
                      <div>
                        <div className="font-medium">{selectedIncident.location}</div>
                        <div className="text-xs text-muted-foreground font-mono">
                          {selectedIncident.lat.toFixed(4)}, {selectedIncident.lng.toFixed(4)}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="text-xs font-semibold text-muted-foreground mb-1">
                      {t('incident.time')}
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-slate-500" />
                      <span>{timeAgo(selectedIncident.timestamp)}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <div className="space-y-3">
                  <div>
                    <div className="text-xs font-semibold text-muted-foreground mb-1">
                      {t('incident.severity')}
                    </div>
                    <div className="flex items-center gap-2">
                      <AlertCircle
                        className="w-4 h-4"
                        style={{ color: severityColorMap[selectedIncident.severity] }}
                      />
                      <span className="font-semibold capitalize">
                        {selectedIncident.severity}
                      </span>
                    </div>
                  </div>

                  <div>
                    <div className="text-xs font-semibold text-muted-foreground mb-1">
                      {t('incident.reported')}
                    </div>
                    <div className="text-lg font-bold">{selectedIncident.reports} reports</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-border">
              <div className="text-xs font-semibold text-muted-foreground mb-2">
                {t('incident.description')}
              </div>
              <p className="text-slate-700 leading-relaxed">
                {selectedIncident.description}
              </p>
            </div>
          </Card>
        )}
      </div>
    </main>
  );
}
