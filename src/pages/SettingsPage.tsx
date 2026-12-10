import React, { useRef, useState } from 'react';
import {
  CheckCircle2,
  Download,
  HardDrive,
  Smartphone,
  Trash2,
  Upload,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { ModuleLevel } from '../types';

export const SettingsPage: React.FC = () => {
  const {
    userData,
    updatePreferences,
    exportBackupJson,
    importBackupJson,
    resetAllData,
    canInstallPwa,
    triggerPwaInstall,
  } = useApp();

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [statusMsg, setStatusMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const handleDownloadBackup = () => {
    const json = exportBackupJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `econlab-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg({ ok: true, text: 'Copia de seguridad JSON descargada correctamente.' });
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result ?? '');
      const res = importBackupJson(text);
      setStatusMsg({ ok: res.ok, text: res.message });
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleResetAll = async () => {
    await resetAllData();
    setConfirmReset(false);
    setStatusMsg({ ok: true, text: 'Datos locales reiniciados a los valores iniciales.' });
  };

  return (
    <div className="stack-lg">
      {/* Appearance & Accessibility */}
      <section className="card stack-md">
        <h2 className="h2" style={{ margin: 0 }}>
          Apariencia, Accesibilidad y Preferencias de Estudio
        </h2>
        <div className="grid-2">
          <div className="field">
            <label>Tema visual</label>
            <div className="segmented">
              {(['system', 'light', 'dark'] as const).map((t) => (
                <button
                  key={t}
                  className={`segmented-btn ${userData.preferences.theme === t ? 'active' : ''}`}
                  onClick={() => updatePreferences({ theme: t })}
                >
                  {t === 'system' ? 'Sistema' : t === 'light' ? 'Claro' : 'Oscuro'}
                </button>
              ))}
            </div>
          </div>

          <div className="field">
            <label>Nivel de ruta guiada</label>
            <div className="segmented">
              {(['Principiante', 'Intermedio', 'Avanzado'] as ModuleLevel[]).map((lvl) => (
                <button
                  key={lvl}
                  className={`segmented-btn ${userData.preferences.guidedLevel === lvl ? 'active' : ''}`}
                  onClick={() => updatePreferences({ guidedLevel: lvl })}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          <div className="field">
            <label>Meta diaria de estudio (minutos): {userData.preferences.dailyGoalMinutes} min</label>
            <input
              type="range"
              min={10}
              max={120}
              step={5}
              value={userData.preferences.dailyGoalMinutes}
              onChange={(e) => updatePreferences({ dailyGoalMinutes: Number(e.target.value) })}
            />
          </div>

          <div className="field">
            <label>Movimiento reducido (Accesibilidad)</label>
            <label className="row small" style={{ cursor: 'pointer', marginTop: 6 }}>
              <input
                type="checkbox"
                checked={userData.preferences.reducedMotion}
                onChange={(e) => updatePreferences({ reducedMotion: e.target.checked })}
              />
              Desactivar transiciones y desplazamiento animado
            </label>
          </div>
        </div>
      </section>

      {/* JSON Backup & Restore */}
      <section className="card stack-md">
        <div className="row-between">
          <div>
            <h2 className="h2" style={{ marginBottom: 3 }}>
              <HardDrive size={18} style={{ verticalAlign: 'middle', marginRight: 6 }} />
              Copias de Seguridad (Exportar / Importar JSON)
            </h2>
            <p className="xs muted" style={{ margin: 0 }}>
              Tus progresos, notas, tarjetas SM-2, presupuestos y simulaciones se almacenan localmente en IndexedDB. Exporta respaldos periódicos para transferirlos entre iPhone, iPad y laptop.
            </p>
          </div>
        </div>

        <div className="row">
          <button className="btn btn-primary" onClick={handleDownloadBackup}>
            <Download size={16} /> Exportar copia JSON
          </button>
          <button className="btn" onClick={() => fileInputRef.current?.click()}>
            <Upload size={16} /> Importar copia JSON
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            style={{ display: 'none' }}
            onChange={handleImportFile}
          />
          {!confirmReset ? (
            <button className="btn btn-ghost text-red" onClick={() => setConfirmReset(true)}>
              <Trash2 size={15} /> Restablecer datos locales
            </button>
          ) : (
            <div className="row">
              <button className="btn btn-danger btn-sm" onClick={() => void handleResetAll()}>
                Confirmar borrado total
              </button>
              <button className="btn btn-sm" onClick={() => setConfirmReset(false)}>
                Cancelar
              </button>
            </div>
          )}
        </div>

        {statusMsg && (
          <div className={`notice ${statusMsg.ok ? 'notice-success' : 'notice-danger'} small`}>
            <CheckCircle2 size={16} />
            <span>{statusMsg.text}</span>
          </div>
        )}
      </section>

      {/* PWA Installation Guide (iPhone / iPad / Desktop) */}
      <section className="card stack-md">
        <div className="row-between">
          <h2 className="h2" style={{ margin: 0 }}>
            <Smartphone size={18} style={{ verticalAlign: 'middle', marginRight: 6 }} />
            Instalar EconLab como Aplicación Offline (PWA)
          </h2>
          {canInstallPwa && (
            <button className="btn btn-primary btn-sm" onClick={() => void triggerPwaInstall()}>
              Instalar ahora en este equipo
            </button>
          )}
        </div>
        <div className="grid-2 small">
          <div className="card-subtle stack-sm">
            <strong>En iPhone e iPad (Safari)</strong>
            <ol style={{ margin: 0, paddingLeft: 18 }} className="stack-sm xs muted">
              <li>Abre la dirección HTTPS de EconLab en Safari.</li>
              <li>Toca el botón <strong>Compartir</strong> (cuadrado con flecha hacia arriba).</li>
              <li>Selecciona <strong>"Añadir a pantalla de inicio"</strong> y pulsa Añadir.</li>
              <li>Abre EconLab desde el icono instalado: funcionará a pantalla completa y sin conexión.</li>
            </ol>
          </div>
          <div className="card-subtle stack-sm">
            <strong>En Windows, macOS y Linux (Chrome / Edge / Brave)</strong>
            <ol style={{ margin: 0, paddingLeft: 18 }} className="stack-sm xs muted">
              <li>Abre EconLab desde HTTPS o <code>localhost</code>.</li>
              <li>Haz clic en el icono de instalación en la barra de direcciones o en el botón "Instalar App".</li>
              <li>Todos los módulos, gráficos y simuladores quedarán precacheados por el Service Worker local.</li>
            </ol>
          </div>
        </div>
      </section>
    </div>
  );
};
