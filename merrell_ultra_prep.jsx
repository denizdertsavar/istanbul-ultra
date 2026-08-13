import React, { useState, useEffect } from 'react';

const RACE_DATE = new Date('2026-09-05T08:00:00+03:00');

const PROGRAM = [
  { date: '2026-08-13', day: 'Per', location: 'İST', title: 'Baseline yol koşusu', detail: '7-8 km @ 6:00-6:15/km, sonunda çim üzerinde 4×100m strides', tag: 'run', runNum: 1 },
  { date: '2026-08-14', day: 'Cum', location: 'İST', title: 'AYAKKABI AL', detail: 'Trail ayakkabı satın al. Akşam 20-30 dk yürüyüş yeni ayakkabıyla — sadece kırılma başlangıcı', tag: 'critical' },
  { date: '2026-08-15', day: 'Cmt', location: 'Kitesurf', title: 'Kitesurf', detail: 'Antrenman yok. Bu bir yük günü — üzerine ekleme.', tag: 'off' },
  { date: '2026-08-16', day: 'Paz', location: 'Kitesurf', title: 'Kitesurf + opsiyonel yürüyüş', detail: '30-45 dk yavaş yürüyüş yeni ayakkabıyla, mümkünse. Değilse skip.', tag: 'off' },
  { date: '2026-08-17', day: 'Pzt', location: 'Ankara', title: 'Rest / üst gövde', detail: 'Rest günü ya da 30-40 dk üst gövde ağırlık. Bacak yükü yok.', tag: 'strength' },
  { date: '2026-08-18', day: 'Sal', location: 'Ankara', title: 'Ağırlık antrenmanı', detail: 'Tam vücut hafif ağırlık, 40-50 dk. Bacak dahil ama alt kilo, çok tekrar.', tag: 'strength' },
  { date: '2026-08-19', day: 'Çar', location: 'Ankara→İST', title: 'Treadmill eğim intervalleri', detail: 'Sabah 25-30 dk. Isınma 10 dk düz. 4×2 dk yürü/jog %6-8 eğimde, aralarda 1 dk düz. Ayakkabıyı test et.', tag: 'run', runNum: null },
  { date: '2026-08-20', day: 'Per', location: 'İST', title: 'İLK TRAIL — Belgrad Ormanı', detail: '12-14 km kolay-orta çaba. Yeni ayakkabı, hidrasyon yeleği tam kit ile. Yokuş = yürü. Beslenme protokolü test (30. dk\'dan itibaren 25-30 dk\'da 1 jel).', tag: 'run', runNum: 2, key: true },
  { date: '2026-08-21', day: 'Cum', location: 'Londra', title: 'Rest — yolculuk', detail: 'Uçuş günü. Rest.', tag: 'off' },
  { date: '2026-08-22', day: 'Cmt', location: 'Londra', title: 'Active rest', detail: 'Uzun yürüyüş serbest. Koşu yok.', tag: 'off' },
  { date: '2026-08-23', day: 'Paz', location: 'Londra', title: 'Active rest', detail: 'Uzun yürüyüş serbest. Koşu yok.', tag: 'off' },
  { date: '2026-08-24', day: 'Pzt', location: 'Ankara', title: 'Rest / hafif ağırlık', detail: 'Dönüş günü sendromu — hafif üst gövde ağırlık ya da rest.', tag: 'strength' },
  { date: '2026-08-25', day: 'Sal', location: 'Ankara', title: 'Treadmill eğim tempo', detail: '35-40 dk. Isınma 10 dk. 5×3 dk %6-8 eğimde tempo (HR 150-160), aralarda 90 sn düz. Soğuma 5 dk. Trail\'e spesifik en iyi Ankara antrenmanı.', tag: 'run', runNum: 3, key: true },
  { date: '2026-08-26', day: 'Çar', location: 'Ankara→İST', title: 'Kısa shakeout', detail: 'Sabah 20 dk çok kolay treadmill. İsteğe bağlı.', tag: 'run', runNum: null },
  { date: '2026-08-27', day: 'Per', location: 'İST', title: 'Rest + kit hazırlığı', detail: 'Zorunlu ekipman listesini gözden geçir. Eksik varsa bugün al. Yelek + tüm ekipmanla mini deneme.', tag: 'off' },
  { date: '2026-08-28', day: 'Cum', location: 'İST', title: 'KİT AL — SPX Watergarden', detail: '12:00-21:00 SPX Watergarden. Zorunlu ekipmanı yanında götür — kontrolden geçmezsen numara yok.', tag: 'critical' },
  { date: '2026-08-29', day: 'Cmt', location: 'İST', title: 'KİLİT UZUN ANTRENMAN', detail: 'Belgrad Ormanı 20-22 km trail, 3.5-4 saat. Tam yarış kiti. Race pace efor (yarış hedef temposundan biraz yavaş). Tam beslenme protokolü. Bu antrenman yarışın simülasyonu — sonuç ne olursa olsun yarış hazırlığın buna göre kalibre olur.', tag: 'run', runNum: 4, key: true },
  { date: '2026-08-30', day: 'Paz', location: 'İST', title: 'Recovery yürüyüş', detail: '45-60 dk kolay yürüyüş. Bacaklarını çevir, dolaşımı canlandır.', tag: 'off' },
  { date: '2026-08-31', day: 'Pzt', location: 'Ankara', title: 'Rest tamamen', detail: 'Sıfır aktivite. Sadece dinlen.', tag: 'off' },
  { date: '2026-09-01', day: 'Sal', location: 'Ankara', title: 'Kısa shakeout', detail: 'Treadmill 25 dk çok kolay + 4×100m strides. Bacakları "koşuyu unutmasın" seviyesinde tut.', tag: 'run', runNum: 5 },
  { date: '2026-09-02', day: 'Çar', location: 'Ankara→İST', title: 'Rest', detail: 'Rest. Belki sabah 20 dk yürüyüş.', tag: 'off' },
  { date: '2026-09-03', day: 'Per', location: 'İST', title: 'Rest + beslenme', detail: 'Rest. Karbonhidrat yüklemesi başlat (normal + %20 karb, düşük lif). Su iç.', tag: 'off' },
  { date: '2026-09-04', day: 'Cum', location: 'İST', title: 'Shakeout + kit final', detail: '20 dk çok kolay yürüyüş + 4 strides. Yelek + tüm ekipman final kontrol. GPX saate yükle. Erken uyu (22:00).', tag: 'off' },
  { date: '2026-09-05', day: 'Cmt', location: 'Kemerburgaz', title: 'YARIŞ — 08:00 START', detail: '04:30 uyan → 05:00 çık → 06:00 sahada → 07:00 drop bag + WC + ısınma → 08:00 START. Hedef 4:00-4:30.', tag: 'race' },
];

const BUREAUCRACY = [
  { id: 'b1', text: 'Sağlık raporu VEYA geçerli sporcu lisansı hazır (son 6 ay içinde, 6 Eylül\'e kadar geçerli)', critical: true },
  { id: 'b2', text: 'Yarış kayıt onayı elimde (email/PDF, sporbilet.com)', critical: false },
  { id: 'b3', text: 'Acil durum kişisi bilgisi kayıtta güncel', critical: false },
  { id: 'b4', text: 'Feragatname imzalanacak (kit tesliminde)', critical: false },
  { id: 'b5', text: 'Kategori değişimi son tarih: 17 Ağustos 17:00 (30K\'da kalıyorum)', critical: false },
];

const MANDATORY_KIT = [
  { id: 'm1', text: 'Kimlik', note: '' },
  { id: 'm2', text: 'Cep telefonu — organizasyon acil numaraları kayıtlı', note: 'Yarış brifinginde verilecek numaralar' },
  { id: 'm3', text: 'Su kabı min 1 litre', note: '2×500ml soft flask veya 1L rezervuar' },
  { id: 'm4', text: 'Katlanabilir kupa/bardak min 15 cl', note: 'Decathlon\'da bulunur, silikon' },
  { id: 'm5', text: 'Acil durum battaniyesi min 1.4m × 2m', note: 'Alüminyum survival blanket' },
  { id: 'm6', text: 'Düdük', note: 'Genelde yelekle beraber geliyor' },
  { id: 'm7', text: 'Elastik bandaj min 100 × 6 cm', note: 'Crepe bandage / vet wrap' },
  { id: 'm8', text: 'Kırmızı bandana veya buff (görünür)', note: 'Merrell etkinliğinden alabilirsin' },
  { id: 'm9', text: 'Sırt veya bel çantası', note: 'Trail yelek yeterli' },
  { id: 'm10', text: 'Enerji besini — 3 saatlik', note: '5-6 jel + 2 bar hedefle' },
  { id: 'm11', text: 'İnce rüzgarlık veya uzun kollu üst', note: 'Katlanır rüzgarlık en pratik' },
  { id: 'm12', text: 'Powerbank', note: '5000 mAh yeterli, kablosuyla' },
  { id: 'm13', text: 'Su geçirmez ceket / yağmurluk', note: 'Hava koşulu bozarsa zorunlu olur' },
];

const PERSONAL_GEAR = [
  { id: 'p1', text: 'Trail ayakkabı — min 40-50 km kırılmış' },
  { id: 'p2', text: 'Trail çorap × 2 çift (yün karışım, blister-resistant)' },
  { id: 'p3', text: 'Koşu tişörtü / singleti — antrenmanda test edilmiş' },
  { id: 'p4', text: 'Koşu şortu — antrenmanda test edilmiş' },
  { id: 'p5', text: 'Kep veya vizör' },
  { id: 'p6', text: 'Güneş gözlüğü' },
  { id: 'p7', text: 'BodyGlide / anti-chafe — göğüs, koltuk altı, iç bacak' },
  { id: 'p8', text: 'Güneş kremi (mineral, terle akmaz)' },
  { id: 'p9', text: 'Saat şarjlı + GPX rota yüklü (istanbulultra.com.tr/files/assets/rotalar/30k.gpx)' },
  { id: 'p10', text: 'Yedek ayakkabı bağı' },
  { id: 'p11', text: 'Drop bag — yedek kıyafet, terlik, atıştırmalık' },
  { id: 'p12', text: 'Elektrolit tabletleri veya tuz kapsülü (kramp önleme)' },
];

const RACE_DAY = [
  { time: '04:30', task: 'Uyan, hafif kahvaltı (500 kcal, karb ağırlıklı, düşük lif, düşük yağ)' },
  { time: '05:00', task: 'Yola çık — İstanbul içi trafik hesaba kat' },
  { time: '06:00', task: 'Kemerburgaz Kent Ormanı\'nda ol' },
  { time: '06:30', task: 'Drop bag teslim, WC (kuyruklar uzun olur, erken git)' },
  { time: '07:00', task: 'Yelek son kontrol — jeller, tuz, telefon, powerbank, battaniye, düdük, bandaj' },
  { time: '07:20', task: 'Dinamik ısınma: 10 dk kolay jog + dinamik esneme' },
  { time: '07:40', task: 'Start alanı önü. 1 jel al. Son WC.' },
  { time: '07:55', task: 'Start alanında konumlan — geride kal, kalabalıktan uzak' },
  { time: '08:00', task: 'START. İlk 2 km çok yavaş — kalabalık ve heyecan tuzak.' },
];

const CP_STRATEGY = [
  { name: 'CP1 Göktürk', km: 4.5, target: '00:30-00:35', cutoff: '—', strategy: 'Su tazele. Yeme. Geç, devam.' },
  { name: 'CP2 Macera Parkı', km: 16.1, target: '01:55-02:10', cutoff: '03:00', strategy: 'Su + tuz + muz. 1 jel. 2 dk max.' },
  { name: 'CP3 Bent', km: 25.7, target: '03:15-03:35', cutoff: '—', strategy: 'Su + tuz. Kola varsa yarım. Son itiş.' },
  { name: 'Finish', km: 30.7, target: '04:00-04:30', cutoff: '06:00', strategy: 'Hedef 4:00-4:30. Cut-off çok rahat.' },
];

const PACING = [
  { phase: 'Km 0-5', hr: 'HR < 145', pace: 'Herkesten yavaş' },
  { phase: 'Km 5-16', hr: 'HR 150-155', pace: 'Rahat, teknik bölümlerde yürü' },
  { phase: 'Km 16-25', hr: 'HR 150-160', pace: 'Beslenme kritik. Kum bölümüne dikkat.' },
  { phase: 'Km 25-30', hr: 'HR open', pace: 'Kalanı bırak' },
];

function useStorage(key, defaultValue) {
  const [value, setValue] = useState(defaultValue);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const res = await window.storage.get(key);
        if (res && res.value) setValue(JSON.parse(res.value));
      } catch (e) {}
      setLoaded(true);
    })();
  }, [key]);

  useEffect(() => {
    if (!loaded) return;
    (async () => {
      try {
        await window.storage.set(key, JSON.stringify(value));
      } catch (e) {}
    })();
  }, [key, value, loaded]);

  return [value, setValue];
}

function useCountdown() {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 60000);
    return () => clearInterval(t);
  }, []);
  const diff = RACE_DATE.getTime() - now;
  const days = Math.max(0, Math.floor(diff / (1000 * 60 * 60 * 24)));
  const hours = Math.max(0, Math.floor((diff / (1000 * 60 * 60)) % 24));
  return { days, hours };
}

const Checkbox = ({ checked, onChange, children, critical }) => (
  <label className={`flex items-start gap-3 py-2.5 cursor-pointer group transition ${checked ? 'opacity-50' : ''}`}>
    <div className="pt-0.5 shrink-0">
      <input type="checkbox" checked={checked} onChange={e => onChange(e.target.checked)} className="sr-only" />
      <div className={`w-5 h-5 border-2 flex items-center justify-center transition ${checked ? 'bg-emerald-800 border-emerald-800' : critical ? 'border-red-700 bg-white' : 'border-stone-400 bg-white group-hover:border-emerald-700'}`}>
        {checked && <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>}
      </div>
    </div>
    <div className={`flex-1 text-sm leading-relaxed ${checked ? 'line-through' : ''}`}>{children}</div>
  </label>
);

const Tag = ({ tag }) => {
  const map = {
    run: { bg: 'bg-emerald-100', text: 'text-emerald-900', label: 'KOŞU' },
    strength: { bg: 'bg-stone-200', text: 'text-stone-700', label: 'AĞIRLIK' },
    off: { bg: 'bg-stone-100', text: 'text-stone-500', label: 'REST' },
    critical: { bg: 'bg-red-100', text: 'text-red-800', label: 'KRİTİK' },
    race: { bg: 'bg-amber-500', text: 'text-white', label: 'YARIŞ' },
  };
  const s = map[tag] || map.off;
  return <span className={`inline-block px-2 py-0.5 text-[10px] font-mono tracking-wider ${s.bg} ${s.text}`}>{s.label}</span>;
};

export default function App() {
  const [tab, setTab] = useState('program');
  const [progDone, setProgDone] = useStorage('prog-done', {});
  const [buroDone, setBuroDone] = useStorage('buro-done', {});
  const [kitDone, setKitDone] = useStorage('kit-done', {});
  const [gearDone, setGearDone] = useStorage('gear-done', {});
  const { days, hours } = useCountdown();

  const today = new Date().toISOString().slice(0, 10);

  const tabs = [
    { id: 'program', label: 'Program' },
    { id: 'kit', label: 'Zorunlu Kit' },
    { id: 'gear', label: 'Kişisel Kit' },
    { id: 'buro', label: 'Bürokrasi' },
    { id: 'race', label: 'Yarış Günü' },
  ];

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-900" style={{ fontFamily: 'ui-sans-serif, system-ui, sans-serif' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600;9..144,800&family=JetBrains+Mono:wght@400;600&display=swap');
        .serif { font-family: 'Fraunces', ui-serif, Georgia, serif; }
        .mono { font-family: 'JetBrains Mono', ui-monospace, monospace; }
      `}</style>

      {/* Header */}
      <header className="bg-emerald-900 text-stone-100 border-b-4 border-amber-500">
        <div className="max-w-4xl mx-auto px-5 py-6">
          <div className="flex items-baseline justify-between gap-4 flex-wrap">
            <div>
              <div className="mono text-[10px] tracking-[0.2em] text-emerald-300 uppercase">Merrell İstanbul Ultra · 5 Eylül 2026</div>
              <h1 className="serif text-3xl sm:text-4xl font-semibold mt-1">30K Hazırlık</h1>
              <div className="text-sm text-emerald-200 mt-1">Kemerburgaz Kent Ormanı · 30.7 km · 481m tırmanış · Cut-off 6 saat</div>
            </div>
            <div className="text-right">
              <div className="mono text-5xl sm:text-6xl font-semibold leading-none">{days}</div>
              <div className="mono text-[10px] tracking-[0.2em] text-emerald-300 mt-1 uppercase">Gün Kaldı · {hours}s</div>
            </div>
          </div>
        </div>
      </header>

      {/* Tab bar */}
      <nav className="bg-white border-b border-stone-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-2 flex overflow-x-auto">
          {tabs.map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`px-4 py-3 text-sm whitespace-nowrap transition border-b-2 ${tab === t.id ? 'border-emerald-800 text-emerald-900 font-semibold' : 'border-transparent text-stone-500 hover:text-stone-800'}`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-5 py-6">
        {tab === 'program' && (
          <div>
            <div className="mb-5 p-4 bg-emerald-50 border-l-4 border-emerald-800 text-sm">
              <div className="serif text-lg font-semibold text-emerald-900 mb-1">5 gerçek koşu antrenmanı</div>
              <div className="text-stone-700 leading-relaxed">
                Kilit günler: <span className="font-semibold">20 Ağu ilk trail</span> · <span className="font-semibold">25 Ağu treadmill eğim tempo</span> · <span className="font-semibold">29 Ağu uzun trail (dress rehearsal)</span>. Diğer koşular yardımcı. Ağırlık antrenmanı devam ama son 2 hafta bacak yükü azalır.
              </div>
            </div>

            <div className="space-y-2">
              {PROGRAM.map(d => {
                const done = progDone[d.date];
                const isToday = d.date === today;
                const isPast = d.date < today;
                return (
                  <div
                    key={d.date}
                    className={`bg-white border transition ${d.key ? 'border-emerald-800 border-l-4' : d.tag === 'critical' ? 'border-red-600 border-l-4' : d.tag === 'race' ? 'border-amber-500 border-l-4' : 'border-stone-200'} ${isToday ? 'ring-2 ring-amber-400' : ''} ${isPast && !done ? 'opacity-60' : ''}`}
                  >
                    <div className="p-4 flex gap-4">
                      <button
                        onClick={() => setProgDone({ ...progDone, [d.date]: !done })}
                        className="shrink-0"
                      >
                        <div className={`w-5 h-5 border-2 flex items-center justify-center transition mt-1 ${done ? 'bg-emerald-800 border-emerald-800' : 'border-stone-400 bg-white'}`}>
                          {done && <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>}
                        </div>
                      </button>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-baseline gap-2 flex-wrap mb-1">
                          <span className="mono text-xs text-stone-500 tracking-wider">{d.date.slice(5).replace('-', '.')} · {d.day}</span>
                          <span className="mono text-[10px] text-stone-400 uppercase tracking-widest">{d.location}</span>
                          <Tag tag={d.tag} />
                          {d.runNum && <span className="mono text-[10px] bg-emerald-800 text-white px-1.5 py-0.5">{d.runNum}/5</span>}
                          {isToday && <span className="mono text-[10px] bg-amber-400 text-amber-950 px-1.5 py-0.5">BUGÜN</span>}
                        </div>
                        <div className={`serif text-lg font-semibold mb-1 ${done ? 'line-through opacity-60' : ''}`}>{d.title}</div>
                        <div className="text-sm text-stone-600 leading-relaxed">{d.detail}</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {tab === 'kit' && (
          <div>
            <div className="mb-5 p-4 bg-red-50 border-l-4 border-red-700">
              <div className="serif text-lg font-semibold text-red-900 mb-1">Kit tesliminde kontrol edilecek</div>
              <div className="text-sm text-stone-700 leading-relaxed">
                Zorunlu ekipmanı 28 Ağu-4 Eyl arası kit teslimine <span className="font-semibold">yanında götürmek zorundasın</span>. Eksik varsa göğüs numarası verilmez. Yarış içinde de rastgele kontrol var — eksik malzeme başına +10 dk ceza veya diskalifiye.
              </div>
            </div>
            <div className="bg-white border border-stone-200 divide-y divide-stone-100 px-4">
              {MANDATORY_KIT.map(item => (
                <Checkbox key={item.id} checked={!!kitDone[item.id]} onChange={v => setKitDone({ ...kitDone, [item.id]: v })} critical>
                  <div className="font-medium">{item.text}</div>
                  {item.note && <div className="text-xs text-stone-500 mt-0.5">→ {item.note}</div>}
                </Checkbox>
              ))}
            </div>
          </div>
        )}

        {tab === 'gear' && (
          <div>
            <div className="mb-5 p-4 bg-stone-100 border-l-4 border-stone-500">
              <div className="serif text-lg font-semibold text-stone-800 mb-1">Kişisel ekipman</div>
              <div className="text-sm text-stone-700 leading-relaxed">Zorunlu değil ama yarışı bitirmek ve rahat etmek için gerekli.</div>
            </div>
            <div className="bg-white border border-stone-200 divide-y divide-stone-100 px-4">
              {PERSONAL_GEAR.map(item => (
                <Checkbox key={item.id} checked={!!gearDone[item.id]} onChange={v => setGearDone({ ...gearDone, [item.id]: v })}>
                  {item.text}
                </Checkbox>
              ))}
            </div>
          </div>
        )}

        {tab === 'buro' && (
          <div>
            <div className="mb-5 p-4 bg-amber-50 border-l-4 border-amber-600">
              <div className="serif text-lg font-semibold text-amber-900 mb-1">Bürokrasi ve idari</div>
              <div className="text-sm text-stone-700 leading-relaxed">
                <span className="font-semibold">Sağlık raporu/lisans</span> 30K için zorunlu — halledilmezse yarışa alınmazsın. Antalya 70.3 için aldığın rapor hâlâ 6 ay içindeyse geçerli.
              </div>
            </div>
            <div className="bg-white border border-stone-200 divide-y divide-stone-100 px-4 mb-5">
              {BUREAUCRACY.map(item => (
                <Checkbox key={item.id} checked={!!buroDone[item.id]} onChange={v => setBuroDone({ ...buroDone, [item.id]: v })} critical={item.critical}>
                  {item.text}
                </Checkbox>
              ))}
            </div>

            <div className="bg-white border border-stone-200 p-4">
              <div className="serif text-base font-semibold mb-3">Kit Dağıtım Programı</div>
              <div className="space-y-2 text-sm">
                <div className="flex gap-3"><span className="mono text-xs text-stone-500 w-24 shrink-0">28-30 Ağu</span><span>SPX Watergarden · 12:00-21:00</span></div>
                <div className="flex gap-3"><span className="mono text-xs text-stone-500 w-24 shrink-0">31 Ağu-3 Eyl</span><span>SPX Trump AVM Mecidiyeköy · 12:00-21:00</span></div>
                <div className="flex gap-3"><span className="mono text-xs text-stone-500 w-24 shrink-0">4 Eyl</span><span>Kemerburgaz Kent Ormanı · 13:00-20:00</span></div>
                <div className="flex gap-3"><span className="mono text-xs text-stone-500 w-24 shrink-0">5 Eyl</span><span>Geç kit (30K): 06:30-07:55 — <span className="text-red-700">önerilmez, önceden al</span></span></div>
              </div>
              <div className="mt-4 text-xs text-stone-500">Önerilen: 28 Ağu Cuma SPX Watergarden. Zorunlu ekipmanı yanında götür.</div>
            </div>
          </div>
        )}

        {tab === 'race' && (
          <div>
            <div className="mb-5 p-4 bg-amber-500 text-white">
              <div className="mono text-[10px] tracking-[0.2em] text-amber-100 uppercase mb-1">5 Eylül 2026 · Cumartesi</div>
              <div className="serif text-2xl font-semibold">Yarış günü zaman çizelgesi</div>
            </div>

            <div className="bg-white border border-stone-200 mb-6">
              <div className="divide-y divide-stone-100">
                {RACE_DAY.map((r, i) => (
                  <div key={i} className="flex gap-4 p-4">
                    <div className="mono text-sm font-semibold text-emerald-800 w-14 shrink-0">{r.time}</div>
                    <div className="text-sm text-stone-700 leading-relaxed">{r.task}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="serif text-xl font-semibold mb-3">CP Stratejisi</div>
            <div className="bg-white border border-stone-200 overflow-hidden mb-6">
              <table className="w-full text-sm">
                <thead className="bg-stone-100 mono text-[10px] uppercase tracking-wider text-stone-600">
                  <tr>
                    <th className="text-left p-3">CP</th>
                    <th className="text-right p-3">Km</th>
                    <th className="text-right p-3">Hedef</th>
                    <th className="text-right p-3">Cut-off</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {CP_STRATEGY.map((cp, i) => (
                    <React.Fragment key={i}>
                      <tr>
                        <td className="p-3 font-medium">{cp.name}</td>
                        <td className="p-3 text-right mono text-xs">{cp.km}</td>
                        <td className="p-3 text-right mono text-xs">{cp.target}</td>
                        <td className="p-3 text-right mono text-xs text-red-700">{cp.cutoff}</td>
                      </tr>
                      <tr className="bg-stone-50">
                        <td colSpan={4} className="px-3 pb-3 text-xs text-stone-600">→ {cp.strategy}</td>
                      </tr>
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="serif text-xl font-semibold mb-3">Tempo Stratejisi</div>
            <div className="bg-white border border-stone-200 divide-y divide-stone-100 mb-6">
              {PACING.map((p, i) => (
                <div key={i} className="p-3 flex gap-4 items-center text-sm">
                  <div className="mono text-xs text-emerald-800 w-20 shrink-0 font-semibold">{p.phase}</div>
                  <div className="mono text-xs text-stone-500 w-24 shrink-0">{p.hr}</div>
                  <div className="text-stone-700">{p.pace}</div>
                </div>
              ))}
            </div>

            <div className="serif text-xl font-semibold mb-3">Beslenme Protokolü</div>
            <div className="bg-white border border-stone-200 p-4 text-sm text-stone-700 leading-relaxed space-y-2">
              <div>• Startta 1 jel (07:55)</div>
              <div>• 30. dakikadan itibaren her 25-30 dk\'da 1 jel</div>
              <div>• Toplam: 5-6 jel + 2 bar hedefle</div>
              <div>• CP\'lerde: su + tuz + muz/portakal. Bilinmeyen gıdayı yeme.</div>
              <div>• Kola varsa CP3'te yarım bardak — son 5 km için kafein şok</div>
              <div>• Her 15 dk\'da bir yudum su, susama beklemeden</div>
            </div>

            <div className="mt-6 p-4 bg-emerald-900 text-emerald-100 text-sm leading-relaxed">
              <div className="serif text-lg text-white mb-2">Üç altın kural</div>
              <div>1. İlk 5 km çok yavaş. Herkesten yavaş. Heyecana kanma.</div>
              <div>2. Yokuş = yürü. Kalp hızı 155+ ise yürü. Yürüyüş hızın koşuya yakın olur, HR 15 atım düşer.</div>
              <div>3. Kum bölümü acıtacak. Efor sabit, tempo düşer. Panik yapma, geçecek.</div>
            </div>
          </div>
        )}
      </main>

      <footer className="max-w-4xl mx-auto px-5 py-8 text-center text-xs text-stone-400 mono tracking-wider">
        HAZIRLIK DASHBOARD · İLERLEME OTOMATİK KAYDEDİLİR
      </footer>
    </div>
  );
}
