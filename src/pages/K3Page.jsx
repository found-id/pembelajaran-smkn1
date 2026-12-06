import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Calculator, Flame, Sparkles, HardHat, CheckCircle2, Settings2 } from 'lucide-react';
import Breadcrumb from '../components/Breadcrumb';
import { useApp } from '../context/AppContext';

const K3Page = () => {
  const { k3Data, isTeacherRole } = useApp();
  const [nmValue, setNmValue] = useState('100');
  const [barValue, setBarValue] = useState('2.2');

  const apdItems = k3Data?.apdItems || [];
  const budaya5R = k3Data?.budaya5R || [];
  const safetyPyramid = k3Data?.safetyPyramid || [];
  const emergencyProcedures = k3Data?.emergencyProcedures || [];
  const torqueReferenceTable = k3Data?.torqueReferenceTable || [];

  const nm = parseFloat(nmValue) || 0;
  const kgfm = (nm * 0.101972).toFixed(2);
  const lbft = (nm * 0.737562).toFixed(2);
  const lbin = (nm * 8.850746).toFixed(1);

  const bar = parseFloat(barValue) || 0;
  const psi = (bar * 14.5038).toFixed(1);
  const kpa = (bar * 100).toFixed(0);
  const kgcm2 = (bar * 1.01972).toFixed(2);

  return (
    <div className="space-y-5">
      <Breadcrumb items={[{ label: 'K3LH, Budaya 5R & Kalkulator Bengkel', to: '/k3lh' }]} />

      <div className="dash-toolbar anim-fade-up">
        <div className="dash-toolbar-title">
          <div className="flex items-center gap-2 mb-1">
            <span className="badge badge-danger">Zero Accident Bengkel SMK</span>
            <span className="badge badge-info">Standar Industri Otomotif</span>
          </div>
          <h1>Keselamatan Kerja (K3LH), Budaya 5R &amp; Kalkulator Teknik</h1>
          <p>
            Pedoman keselamatan kerja praktikum bengkel otomotif serta konverter satuan kunci torsi &amp; tekanan mesin.
          </p>
        </div>

        {isTeacherRole && (
          <Link to="/admin?section=k3" className="btn btn-primary">
            <Settings2 size={15} /> Kelola Data K3LH &amp; Torsi
          </Link>
        )}
      </div>

      {/* Interactive Workshop Calculators */}
      <div id="kalkulator" className="grid grid-cols-1 lg:grid-cols-2 gap-4 anim-fade-up scroll-mt-28">
        <div className="panel">
          <div className="panel-header">
            <h3 className="flex items-center gap-2">
              <Calculator size={16} style={{ color: 'var(--accent)' }} />
              Kalkulator Konversi Momen Torsi (Torque Wrench)
            </h3>
            <span className="badge badge-accent">Presisi Mekanik</span>
          </div>
          <div className="panel-body space-y-4">
            <div>
              <label className="form-label">Masukkan Nilai Torsi dalam Newton-Meter (Nm)</label>
              <div className="flex flex-wrap sm:flex-nowrap items-center gap-2">
                <input
                  type="number"
                  step="any"
                  value={nmValue}
                  onChange={(e) => setNmValue(e.target.value)}
                  className="input tabular font-bold text-[16px]"
                  placeholder="100"
                />
                <div className="flex gap-1 shrink-0">
                  {[25, 40, 85, 105].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setNmValue(String(preset))}
                      className="btn btn-sm tabular"
                    >
                      {preset} Nm
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="p-3 rounded-[10px] border" style={{ background: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}>
                <span className="block text-[11px] font-semibold" style={{ color: 'var(--text-muted)' }}>Kilogram-force meter</span>
                <strong className="block text-[18px] font-extrabold tabular mt-0.5" style={{ color: 'var(--accent-hover)' }}>
                  {kgfm} <small className="text-[11px]">kgf·m</small>
                </strong>
              </div>
              <div className="p-3 rounded-[10px] border" style={{ background: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}>
                <span className="block text-[11px] font-semibold" style={{ color: 'var(--text-muted)' }}>Pound-foot</span>
                <strong className="block text-[18px] font-extrabold tabular mt-0.5" style={{ color: 'var(--text-main)' }}>
                  {lbft} <small className="text-[11px]">ft·lb</small>
                </strong>
              </div>
              <div className="p-3 rounded-[10px] border" style={{ background: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}>
                <span className="block text-[11px] font-semibold" style={{ color: 'var(--text-muted)' }}>Pound-inch</span>
                <strong className="block text-[18px] font-extrabold tabular mt-0.5" style={{ color: 'var(--text-main)' }}>
                  {lbin} <small className="text-[11px]">in·lb</small>
                </strong>
              </div>
            </div>
          </div>
        </div>

        <div className="panel">
          <div className="panel-header">
            <h3 className="flex items-center gap-2">
              <Calculator size={16} style={{ color: 'var(--k3-green)' }} />
              Kalkulator Tekanan Kompresi &amp; Ban (Pressure)
            </h3>
            <span className="badge badge-success">Pneumatik &amp; Mesin</span>
          </div>
          <div className="panel-body space-y-4">
            <div>
              <label className="form-label">Masukkan Nilai Tekanan dalam Bar</label>
              <div className="flex flex-wrap sm:flex-nowrap items-center gap-2">
                <input
                  type="number"
                  step="any"
                  value={barValue}
                  onChange={(e) => setBarValue(e.target.value)}
                  className="input tabular font-bold text-[16px]"
                  placeholder="2.2"
                />
                <div className="flex gap-1 shrink-0">
                  {[2.0, 2.3, 8.0, 11.5].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setBarValue(String(preset))}
                      className="btn btn-sm tabular"
                    >
                      {preset} Bar
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="p-3 rounded-[10px] border" style={{ background: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}>
                <span className="block text-[11px] font-semibold" style={{ color: 'var(--text-muted)' }}>Pounds / Sq Inch</span>
                <strong className="block text-[18px] font-extrabold tabular mt-0.5" style={{ color: 'var(--k3-green-text)' }}>
                  {psi} <small className="text-[11px]">PSI</small>
                </strong>
              </div>
              <div className="p-3 rounded-[10px] border" style={{ background: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}>
                <span className="block text-[11px] font-semibold" style={{ color: 'var(--text-muted)' }}>Kilopascal (SI)</span>
                <strong className="block text-[18px] font-extrabold tabular mt-0.5" style={{ color: 'var(--text-main)' }}>
                  {kpa} <small className="text-[11px]">kPa</small>
                </strong>
              </div>
              <div className="p-3 rounded-[10px] border" style={{ background: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}>
                <span className="block text-[11px] font-semibold" style={{ color: 'var(--text-muted)' }}>Kilogram / cm²</span>
                <strong className="block text-[18px] font-extrabold tabular mt-0.5" style={{ color: 'var(--text-main)' }}>
                  {kgcm2} <small className="text-[11px]">kg/cm²</small>
                </strong>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Torque Table */}
      <div className="panel">
        <div className="panel-header">
          <h3>Tabel Referensi Standar Torsi Baut Umum Kendaraan</h3>
          <span className="text-[12px]" style={{ color: 'var(--text-muted)' }}>
            Selalu utamakan spesifikasi Service Manual pabrikan unit
          </span>
        </div>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Komponen Kendaraan</th>
                <th>Ukuran Kunci</th>
                <th>Momen Standar (Nm)</th>
                <th>Konversi (kgf·m)</th>
                <th>Catatan K3 &amp; Pemasangan</th>
              </tr>
            </thead>
            <tbody>
              {torqueReferenceTable.map((row, idx) => (
                <tr key={idx}>
                  <td><strong>{row.component}</strong></td>
                  <td className="tabular">{row.size}</td>
                  <td className="tabular font-bold" style={{ color: 'var(--accent-hover)' }}>{row.torqueNm}</td>
                  <td className="tabular">{row.torqueKgfm}</td>
                  <td style={{ color: 'var(--text-secondary)' }}>{row.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* APD & Safety Pyramid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="panel lg:col-span-7">
          <div className="panel-header">
            <h3 className="flex items-center gap-2">
              <HardHat size={16} style={{ color: 'var(--accent)' }} />
              Alat Pelindung Diri (APD) Wajib Bengkel ({apdItems.length})
            </h3>
            <span className="badge badge-danger">Wajib Praktikan</span>
          </div>
          <div className="panel-body grid grid-cols-1 sm:grid-cols-2 gap-3">
            {apdItems.map((apd, idx) => (
              <div
                key={apd.id || idx}
                className="p-3.5 rounded-[12px] border flex flex-col justify-between"
                style={{ background: 'var(--bg-subtle)', borderColor: 'var(--border-light)' }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="badge badge-accent">{apd.code}</span>
                    <span className="text-[10.5px] font-extrabold" style={{ color: 'var(--k3-red-text)' }}>
                      {apd.mandatory}
                    </span>
                  </div>
                  <h4 className="text-[13.5px] font-bold mb-1" style={{ color: 'var(--text-main)' }}>
                    {apd.name}
                  </h4>
                  <p className="text-[12px] leading-relaxed mb-2" style={{ color: 'var(--text-secondary)' }}>
                    {apd.purpose}
                  </p>
                </div>
                {apd.inspection && (
                  <div className="pt-2 border-t text-[11px]" style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}>
                    <strong>Cek:</strong> {apd.inspection}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="panel">
            <div className="panel-header">
              <h3 className="flex items-center gap-2">
                <ShieldCheck size={16} style={{ color: 'var(--k3-green)' }} />
                Piramida Pencegahan Insiden Bengkel
              </h3>
            </div>
            <div className="panel-body space-y-2">
              {safetyPyramid.map((tier) => {
                const borderColors = {
                  1: '#dc2626',
                  2: '#ea580c',
                  3: '#d97706',
                  4: '#2563eb',
                  5: '#10b981',
                };
                return (
                  <div
                    key={tier.level}
                    className="p-3 rounded-[10px] border"
                    style={{
                      background: 'var(--bg-subtle)',
                      borderColor: 'var(--border-light)',
                      borderLeft: `4px solid ${borderColors[tier.level] || '#2563eb'}`,
                    }}
                  >
                    <div className="flex items-center justify-between gap-2 mb-0.5">
                      <strong className="text-[12.8px]" style={{ color: 'var(--text-main)' }}>
                        {tier.label}
                      </strong>
                      <span className="badge badge-neutral tabular">{tier.target}</span>
                    </div>
                    <p className="text-[11.5px] m-0" style={{ color: 'var(--text-muted)' }}>
                      {tier.tip}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="panel">
            <div className="panel-header">
              <h3 className="flex items-center gap-2">
                <Flame size={16} style={{ color: 'var(--k3-red)' }} />
                Prosedur Tanggap Darurat Bengkel
              </h3>
            </div>
            <div className="panel-body space-y-3">
              {emergencyProcedures.map((em, i) => (
                <div
                  key={i}
                  className="p-3 rounded-[10px] border"
                  style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <strong className="text-[13px]" style={{ color: 'var(--text-main)' }}>{em.title}</strong>
                    <span className={`badge ${em.tone || 'badge-danger'}`}>{em.badge}</span>
                  </div>
                  <ul className="space-y-1 m-0 pl-4 text-[12px]" style={{ color: 'var(--text-secondary)' }}>
                    {(em.steps || []).map((st, idx) => (
                      <li key={idx}>{st}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Budaya 5R */}
      <div className="panel">
        <div className="panel-header">
          <h3 className="flex items-center gap-2">
            <Sparkles size={16} style={{ color: 'var(--accent)' }} />
            Budaya Kerja Industri 5R / 5S di Bengkel SMK
          </h3>
          <span className="badge badge-success">Standar Industri</span>
        </div>
        <div className="panel-body grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {budaya5R.map((r, idx) => (
            <div
              key={r.code || idx}
              className="p-4 rounded-[12px] border flex flex-col justify-between"
              style={{ background: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="badge badge-accent">{r.code}</span>
                  <span className="text-[11px] font-bold uppercase tracking-wider" style={{ color: 'var(--text-light)' }}>
                    {r.jp}
                  </span>
                </div>
                <h4 className="text-[15px] font-extrabold mb-1.5" style={{ color: 'var(--text-main)' }}>
                  {r.idName}
                </h4>
                <p className="text-[12px] leading-relaxed mb-3" style={{ color: 'var(--text-secondary)' }}>
                  {r.desc}
                </p>
              </div>
              {r.action && (
                <div
                  className="p-2.5 rounded-[8px] text-[11.5px] flex items-start gap-1.5"
                  style={{ background: 'var(--bg-surface)', color: 'var(--text-main)' }}
                >
                  <CheckCircle2 size={13} style={{ color: 'var(--k3-green)' }} className="shrink-0 mt-0.5" />
                  <span>{r.action}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default K3Page;
