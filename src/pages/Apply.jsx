import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import PlaceholderImage from '../components/PlaceholderImage'

const TOTAL_STEPS = 4

const serviceOptions = [
  { id: 'model', label: 'Фото товара на модели', desc: 'AI-модель в студии или на локации' },
  { id: 'lookbook', label: 'Лукбук', desc: 'Editorial-серия для коллекции' },
  { id: 'subject', label: 'Предметная съёмка', desc: 'Чистый белый фон без модели' },
  { id: 'reels', label: 'Видео для Reels / Stories', desc: 'По запросу', soon: true },
]

const modelOptions = [
  { id: 'f1', label: 'Женский, стандарт' },
  { id: 'f2', label: 'Женский, плюс-сайз' },
  { id: 'm1', label: 'Мужской, стандарт' },
  { id: 'm2', label: 'Мужской, атлетик' },
  { id: 'any', label: 'На ваш выбор' },
]

const bgOptions = ['Студия (белый)', 'Лайфстайл', 'Улица', 'Интерьер', 'На ваш выбор']
const formatOptions = ['Квадрат (маркетплейс)', 'Вертикаль (Reels, Stories)', 'Горизонталь', 'WB / Ozon / Lamoda']
const countOptions = ['1', '3', '5', 'Своё значение']
const orderTypeOptions = ['Разовый', 'Регулярно']

function ProgressBar({ step }) {
  return (
    <div className="flex items-center gap-0 mb-12">
      {Array.from({ length: TOTAL_STEPS }, (_, i) => (
        <div key={i} className="flex items-center flex-1 last:flex-none">
          <div className={`w-7 h-7 flex items-center justify-center border text-[10px] tracking-wider font-medium transition-all duration-200 ${
            i + 1 < step ? 'bg-graphite text-cream border-graphite'
            : i + 1 === step ? 'bg-graphite text-cream border-graphite'
            : 'bg-cream text-stone-400 border-stone-300'
          }`}>
            {i + 1 < step ? '✓' : i + 1}
          </div>
          {i < TOTAL_STEPS - 1 && (
            <div className={`flex-1 h-px transition-all duration-200 ${i + 1 < step ? 'bg-graphite' : 'bg-stone-200'}`} />
          )}
        </div>
      ))}
    </div>
  )
}

function StepLabel({ step }) {
  const labels = ['Контакт', 'Что нужно', 'Материалы', 'Стиль и детали']
  return (
    <div className="flex items-center gap-3 mb-2">
      <p className="label-caps text-stone-400">Шаг {step} из {TOTAL_STEPS}</p>
      <span className="text-stone-300">—</span>
      <p className="label-caps text-graphite">{labels[step - 1]}</p>
    </div>
  )
}

function FieldWrapper({ label, required, error, children }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="label-caps text-[9px]">
        {label}{required && <span className="text-accent ml-1">*</span>}
      </label>
      {children}
      {error && <span className="text-[10px] text-red-400 tracking-wider">{error}</span>}
    </div>
  )
}

export default function Apply() {
  const [step, setStep] = useState(1)
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState({})
  const fileInputRef = useRef(null)

  const [form, setForm] = useState({
    name: '',
    brand: '',
    telegram: '',
    contact: '',
    services: [],
    files: [],
    quantity: '',
    photosPerItem: '3',
    photosCustom: '',
    models: [],
    bg: '',
    format: '',
    deadline: '',
    orderType: '',
    comment: '',
  })

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }))

  const toggleArr = (key, val) => {
    setForm(f => {
      const arr = f[key]
      return { ...f, [key]: arr.includes(val) ? arr.filter(x => x !== val) : [...arr, val] }
    })
  }

  const handleFiles = (e) => {
    const files = Array.from(e.target.files || [])
    setForm(f => ({ ...f, files: [...f.files, ...files] }))
  }

  const handleDrop = (e) => {
    e.preventDefault()
    const files = Array.from(e.dataTransfer.files)
    setForm(f => ({ ...f, files: [...f.files, ...files] }))
  }

  const removeFile = (i) => {
    setForm(f => ({ ...f, files: f.files.filter((_, idx) => idx !== i) }))
  }

  const validate = () => {
    const errs = {}
    if (step === 1) {
      if (!form.name.trim()) errs.name = 'Укажите имя'
      if (!form.telegram.trim()) errs.telegram = 'Telegram обязателен'
    }
    if (step === 2) {
      if (form.services.length === 0) errs.services = 'Выберите хотя бы одну услугу'
    }
    if (step === 3) {
      if (!form.quantity.trim()) errs.quantity = 'Укажите количество вещей'
    }
    return errs
  }

  const next = () => {
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setErrors({})
    setStep(s => Math.min(s + 1, TOTAL_STEPS))
  }

  const prev = () => { setErrors({}); setStep(s => Math.max(s - 1, 1)) }

  const submit = () => {
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <section className="section-pad min-h-[calc(100vh-56px)] flex items-center">
        <div className="max-w-screen-xl mx-auto w-full">
          <div className="max-w-lg">
            <div className="w-px h-20 bg-graphite mb-12" />
            <p className="label-caps text-stone-400 mb-6">Заявка принята</p>
            <h1 className="font-serif text-4xl md:text-6xl font-light text-graphite leading-[1.05] mb-8">
              Спасибо.<br />Мы скоро<br />свяжемся.
            </h1>
            <p className="text-sm text-stone-500 leading-relaxed mb-12 font-light max-w-sm">
              Мы свяжемся с вами в Telegram в ближайшее время — обсудим детали,
              подберём модель и стиль, рассчитаем стоимость.
            </p>
            <Link to="/" className="btn-primary inline-block">
              Вернуться на главную
            </Link>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="section-pad">
      <div className="max-w-screen-xl mx-auto">
        <div className="max-w-2xl">
          <p className="label-caps mb-4 text-stone-400">Форма заявки</p>
          <h1 className="font-serif text-3xl md:text-5xl font-light text-graphite mb-12 leading-[1.05]">
            Оставить заявку
          </h1>

          <ProgressBar step={step} />
          <StepLabel step={step} />

          <div className="border-t border-stone-200 pt-10 mt-2">

            {/* Step 1: Contact */}
            {step === 1 && (
              <div className="flex flex-col gap-8">
                <h2 className="font-serif text-xl font-light text-graphite">Контактные данные</h2>
                <FieldWrapper label="Имя" required error={errors.name}>
                  <input
                    className={`input-field ${errors.name ? 'error' : ''}`}
                    placeholder="Ваше имя"
                    value={form.name}
                    onChange={e => set('name', e.target.value)}
                  />
                </FieldWrapper>
                <FieldWrapper label="Бренд / шоурум">
                  <input
                    className="input-field"
                    placeholder="Название бренда или шоурума"
                    value={form.brand}
                    onChange={e => set('brand', e.target.value)}
                  />
                </FieldWrapper>
                <FieldWrapper label="Telegram" required error={errors.telegram}>
                  <input
                    className={`input-field ${errors.telegram ? 'error' : ''}`}
                    placeholder="@username"
                    value={form.telegram}
                    onChange={e => set('telegram', e.target.value)}
                  />
                </FieldWrapper>
                <FieldWrapper label="E-mail или телефон">
                  <input
                    className="input-field"
                    placeholder="email@example.com или +7 999 000 00 00"
                    value={form.contact}
                    onChange={e => set('contact', e.target.value)}
                  />
                </FieldWrapper>
              </div>
            )}

            {/* Step 2: Services */}
            {step === 2 && (
              <div className="flex flex-col gap-6">
                <h2 className="font-serif text-xl font-light text-graphite">Что вам нужно?</h2>
                {errors.services && <p className="text-[10px] text-red-400 tracking-wider">{errors.services}</p>}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-stone-200">
                  {serviceOptions.map(opt => {
                    const active = form.services.includes(opt.id)
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => toggleArr('services', opt.id)}
                        className={`bg-cream p-6 text-left flex flex-col gap-2 transition-colors duration-150 border-2 ${
                          active ? 'border-graphite' : 'border-transparent'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-xs font-medium tracking-editorial uppercase text-graphite leading-snug">
                            {opt.label}
                          </span>
                          {opt.soon && (
                            <span className="text-[9px] tracking-widest uppercase text-accent border border-accent px-1.5 py-0.5 shrink-0">
                              По запросу
                            </span>
                          )}
                        </div>
                        <span className="text-[10px] text-stone-400 font-light">{opt.desc}</span>
                        <div className={`mt-auto w-3 h-3 border transition-all ${active ? 'bg-graphite border-graphite' : 'border-stone-300'}`} />
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Step 3: Materials */}
            {step === 3 && (
              <div className="flex flex-col gap-8">
                <h2 className="font-serif text-xl font-light text-graphite">Ваши материалы</h2>

                {/* Drag & drop */}
                <div>
                  <label className="label-caps text-[9px] block mb-3">Фото вещей</label>
                  <div
                    className="border border-dashed border-stone-300 p-10 text-center cursor-pointer hover:border-graphite transition-colors duration-150"
                    onDragOver={e => e.preventDefault()}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <p className="text-xs text-stone-400 font-light tracking-wider">
                      Перетащите файлы сюда или <span className="text-graphite border-b border-graphite">нажмите для выбора</span>
                    </p>
                    <p className="text-[10px] text-stone-300 mt-2 tracking-wider">
                      JPG, PNG, HEIC — несколько файлов
                    </p>
                    <input
                      ref={fileInputRef}
                      type="file"
                      multiple
                      accept="image/*"
                      className="hidden"
                      onChange={handleFiles}
                    />
                  </div>
                  {form.files.length > 0 && (
                    <div className="mt-4 grid grid-cols-3 sm:grid-cols-5 gap-2">
                      {form.files.map((file, i) => (
                        <div key={i} className="relative group">
                          <div className="aspect-square bg-stone-100 border border-stone-200 overflow-hidden">
                            {file.type?.startsWith('image/') ? (
                              <img
                                src={URL.createObjectURL(file)}
                                alt={file.name}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center">
                                <span className="text-[8px] text-stone-400 text-center px-1 break-all">{file.name}</span>
                              </div>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFile(i)}
                            className="absolute top-1 right-1 w-5 h-5 bg-graphite text-cream text-[10px] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            ×
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <FieldWrapper label="Количество вещей / позиций" required error={errors.quantity}>
                  <input
                    className={`input-field ${errors.quantity ? 'error' : ''}`}
                    type="number"
                    min="1"
                    placeholder="Например: 12"
                    value={form.quantity}
                    onChange={e => set('quantity', e.target.value)}
                  />
                </FieldWrapper>

                <div>
                  <label className="label-caps text-[9px] block mb-3">Фото на каждую вещь</label>
                  <div className="flex flex-wrap gap-px bg-stone-200">
                    {countOptions.map(opt => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => set('photosPerItem', opt)}
                        className={`px-5 py-2.5 text-xs tracking-wider font-light transition-colors ${
                          form.photosPerItem === opt
                            ? 'bg-graphite text-cream'
                            : 'bg-cream text-stone-500 hover:text-graphite'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                  {form.photosPerItem === 'Своё значение' && (
                    <input
                      className="input-field mt-4"
                      type="number"
                      min="1"
                      placeholder="Введите количество"
                      value={form.photosCustom}
                      onChange={e => set('photosCustom', e.target.value)}
                    />
                  )}
                </div>
              </div>
            )}

            {/* Step 4: Style */}
            {step === 4 && (
              <div className="flex flex-col gap-8">
                <h2 className="font-serif text-xl font-light text-graphite">Стиль и детали</h2>

                {/* Models */}
                <div>
                  <label className="label-caps text-[9px] block mb-3">Тип модели (можно несколько)</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-px bg-stone-200">
                    {modelOptions.map(m => {
                      const active = form.models.includes(m.id)
                      return (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => toggleArr('models', m.id)}
                          className={`bg-cream flex flex-col gap-3 p-4 text-left transition-colors border-2 ${
                            active ? 'border-graphite' : 'border-transparent'
                          }`}
                        >
                          <PlaceholderImage label="" aspectRatio="aspect-square" className="w-full" />
                          <span className="text-[10px] tracking-wider uppercase text-graphite font-light">{m.label}</span>
                          <div className={`w-3 h-3 border transition-all ${active ? 'bg-graphite border-graphite' : 'border-stone-300'}`} />
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* Background */}
                <div>
                  <label className="label-caps text-[9px] block mb-3">Фон / сцена</label>
                  <div className="flex flex-wrap gap-px bg-stone-200">
                    {bgOptions.map(opt => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => set('bg', opt)}
                        className={`px-5 py-2.5 text-[10px] tracking-wider uppercase transition-colors ${
                          form.bg === opt ? 'bg-graphite text-cream' : 'bg-cream text-stone-500 hover:text-graphite'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Format */}
                <div>
                  <label className="label-caps text-[9px] block mb-3">Формат кадра</label>
                  <div className="flex flex-wrap gap-px bg-stone-200">
                    {formatOptions.map(opt => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => set('format', opt)}
                        className={`px-5 py-2.5 text-[10px] tracking-wider uppercase transition-colors ${
                          form.format === opt ? 'bg-graphite text-cream' : 'bg-cream text-stone-500 hover:text-graphite'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Deadline */}
                <FieldWrapper label="Когда нужен результат">
                  <input
                    type="date"
                    className="input-field"
                    value={form.deadline}
                    onChange={e => set('deadline', e.target.value)}
                  />
                </FieldWrapper>

                {/* Order type */}
                <div>
                  <label className="label-caps text-[9px] block mb-3">Тип заказа</label>
                  <div className="flex gap-px bg-stone-200 w-fit">
                    {orderTypeOptions.map(opt => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => set('orderType', opt)}
                        className={`px-7 py-3 text-xs tracking-wider uppercase transition-colors ${
                          form.orderType === opt ? 'bg-graphite text-cream' : 'bg-cream text-stone-500 hover:text-graphite'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Comment */}
                <FieldWrapper label="Комментарий и референсы">
                  <textarea
                    className="input-field resize-none h-28 border border-stone-200 px-3 py-3"
                    placeholder="Опишите пожелания, приложите ссылки на референсы, укажите особенности вещей..."
                    value={form.comment}
                    onChange={e => set('comment', e.target.value)}
                  />
                </FieldWrapper>
              </div>
            )}

            {/* Navigation */}
            <div className="flex items-center justify-between mt-12 pt-8 border-t border-stone-200">
              {step > 1 ? (
                <button type="button" onClick={prev} className="btn-outline text-xs px-6 py-3">
                  Назад
                </button>
              ) : (
                <div />
              )}

              {step < TOTAL_STEPS ? (
                <button type="button" onClick={next} className="btn-primary text-xs px-8 py-3">
                  Далее
                </button>
              ) : (
                <button type="button" onClick={submit} className="btn-primary text-xs px-8 py-3">
                  Отправить заявку
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
