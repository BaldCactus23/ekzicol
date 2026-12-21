import { useState } from 'react'
import type { FormEvent } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock3,
  Droplets,
  Layers3,
  Leaf,
  Mail,
  MapPin,
  Menu,
  MoveDiagonal,
  Package,
  Phone,
  Plus,
  ShieldCheck,
  Wrench,
  X,
} from 'lucide-react'
import { formatPrice, products } from '../data/products'
import type { Product, ProductCategory } from '../data/products'
import '../App.css'

type Filter = 'Все' | ProductCategory
type FormStatus = 'idle' | 'error' | 'ready'

const navItems = [
  { href: '#catalog', label: 'Продукция' },
  { href: '#selection', label: 'Подбор' },
  { href: '#technology', label: 'Технология' },
  { href: '#contacts', label: 'Контакты' },
]

const recommendations = [
  {
    title: 'Паркет и инженерная доска',
    text: 'Однокомпонентная система для деревянных покрытий',
    productId: 'silan-uno',
    tag: 'SILAN UNO',
  },
  {
    title: 'Фанера и деревянные основания',
    text: 'Двухкомпонентный полиуретановый состав',
    productId: 'pu2k-original',
    tag: 'PU-2K ORIGINAL',
  },
  {
    title: 'SPC, LVT и кварц',
    text: 'MS-полимерный клей для модульных покрытий',
    productId: 'ms-quartz',
    tag: 'MS QUARTZ',
  },
  {
    title: 'Подготовка основания',
    text: 'Укрепление и улучшение адгезии перед укладкой',
    productId: 'primer-pu',
    tag: 'PRIMER PU',
  },
]

const faq = [
  {
    question: 'Как выбрать клей под покрытие?',
    answer: 'Определите тип покрытия, основание и условия эксплуатации. Для паркета и инженерной доски начните с Silan Uno или двухкомпонентных PU-2K, для SPC и LVT — с MS Quartz. Перед заказом специалист PARKETPRO подтвердит совместимость с вашей задачей.',
  },
  {
    question: 'Зачем нужен грунт перед укладкой?',
    answer: 'Грунт укрепляет и подготавливает основание, улучшает адгезию, а отдельные составы добавляют влагоизоляцию. Выбор между полиуретановой и эпоксидной системой зависит от состояния и влажности основания.',
  },
  {
    question: 'Где посмотреть технические характеристики?',
    answer: 'В карточках указаны тип состава, фасовка и область применения. Расход, время работы и точную технологию уточняйте по инструкции конкретного продукта или у специалиста перед началом работ.',
  },
  {
    question: 'Как заказать продукцию?',
    answer: 'Выберите продукт и подготовьте запрос через форму на этой странице. Вы сможете отправить его на info@parket-pro.com через свою почтовую программу. Для срочного подбора позвоните +7 499 648-87-77.',
  },
]

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [filter, setFilter] = useState<Filter>('Все')
  const [detailProduct, setDetailProduct] = useState<Product | null>(null)
  const [form, setForm] = useState({ name: '', phone: '', product: '', message: '' })
  const [formStatus, setFormStatus] = useState<FormStatus>('idle')

  const visibleProducts = filter === 'Все' ? products : products.filter(product => product.category === filter)
  const mailto = `mailto:info@parket-pro.com?subject=${encodeURIComponent(`Запрос EKZICOL — ${form.product || 'подбор продукта'}`)}&body=${encodeURIComponent(`Имя: ${form.name}\nТелефон: ${form.phone}\nПродукт: ${form.product}\nЗадача: ${form.message || 'Не указана'}`)}`

  const openRecommendation = (id: string) => {
    const product = products.find(item => item.id === id)
    if (product) setDetailProduct(product)
  }

  const requestProduct = (product: Product) => {
    setForm(current => ({ ...current, product: product.name }))
    setFormStatus('idle')
    setDetailProduct(null)
    window.setTimeout(() => document.querySelector('#contacts')?.scrollIntoView({ behavior: 'smooth' }), 100)
  }

  const updateForm = (field: keyof typeof form, value: string) => {
    setForm(current => ({ ...current, [field]: value }))
    setFormStatus('idle')
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const phoneDigits = form.phone.replace(/\D/g, '')
    if (form.name.trim().length < 2 || phoneDigits.length < 10 || !form.product) {
      setFormStatus('error')
      return
    }
    setFormStatus('ready')
  }

  return (
    <>
      <a className="skip-link" href="#main">Перейти к содержанию</a>
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#main" aria-label="EKZICOL — к началу страницы" onClick={() => setMenuOpen(false)}>
            <img src="./images/logo.png" alt="EKZICOL" width="400" height="80" />
          </a>
          <nav className={`site-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Основная навигация">
            {navItems.map(item => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>
            ))}
            <a className="mobile-phone" href="tel:+74996488777">+7 499 648-87-77</a>
          </nav>
          <a className="header-phone" href="tel:+74996488777"><Phone size={17} />+7 499 648-87-77</a>
          <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'} aria-expanded={menuOpen} onClick={() => setMenuOpen(open => !open)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span />Профессиональная паркетная химия</p>
            <h1 id="hero-title">Надёжный пол.<br />Начинается<br />с <mark>EKZICOL.</mark></h1>
            <p className="hero-lead">Клеи и грунты для паркета, инженерной доски, SPC и LVT. Точная связь материала, основания и технологии.</p>
            <div className="hero-actions">
              <a className="button button--dark" href="#catalog">Выбрать продукт<ArrowRight size={19} /></a>
              <a className="text-link" href="#selection">Помочь с выбором<ArrowUpRight size={18} /></a>
            </div>
            <div className="hero-note"><CheckCircle2 size={20} /><span>Подбор и приобретение<br /><strong>в PARKETPRO</strong></span></div>
          </div>

          <div className="hero-visual" aria-label="Клеи и грунт EKZICOL">
            <div className="hero-brand-lines" aria-hidden="true"><i /><i /><i /></div>
            <span className="hero-tech">PU / MS / EPOXY</span>
            <img className="hero-product hero-product--primer" src="./images/primer-pu.webp" alt="Грунт EKZICOL Primer PU" width="1000" height="1000" />
            <img className="hero-product hero-product--main" src="./images/pu2k-original.webp" alt="Клей EKZICOL Eco PU-2K Original" width="1024" height="1024" fetchPriority="high" />
            <img className="hero-product hero-product--silan" src="./images/silan-uno.webp" alt="Клей EKZICOL Silan Uno" width="1000" height="1000" />
            <div className="hero-system"><strong>7</strong><span>продуктов<br />одна система</span></div>
          </div>
        </section>

        <section className="proof-strip" aria-label="Ключевые свойства">
          <div><ShieldCheck /><span><strong>Надёжное сцепление</strong> с основанием</span></div>
          <div><MoveDiagonal /><span><strong>Эластичность</strong> подвижек древесины</span></div>
          <div><Droplets /><span><strong>Подготовка</strong> и влагоизоляция</span></div>
          <div><Leaf /><span><strong>Профессиональные</strong> составы</span></div>
        </section>

        <section className="about section-shell">
          <div className="section-heading">
            <p className="section-label">СИСТЕМНЫЙ ПОДХОД</p>
            <h2>Не просто клей.<br /><span>Уверенность в каждом слое.</span></h2>
          </div>
          <div className="about-content">
            <p className="about-lead">Красивое покрытие держится на том, чего не видно. EKZICOL объединяет подготовку основания и укладку в одну понятную систему.</p>
            <p>Составы для разных покрытий и оснований помогают подобрать технологию под конкретный объект — без универсальных обещаний и лишних сложностей.</p>
            <ul className="check-list">
              <li><Check />Для дерева, кварца и виниловых покрытий</li>
              <li><Check />Одно- и двухкомпонентные технологии</li>
              <li><Check />Понятный выбор фасовки и назначения</li>
              <li><Check />Консультация перед применением</li>
            </ul>
          </div>
        </section>

        <section className="selection" id="selection" aria-labelledby="selection-title">
          <div className="section-shell selection-inner">
            <div className="selection-intro">
              <p className="section-label section-label--light">БЫСТРЫЙ ПОДБОР</p>
              <h2 id="selection-title">Что будем<br />укладывать?</h2>
              <p>Выберите задачу — покажем подходящий продукт и его назначение.</p>
              <a href="#contacts" className="text-link text-link--light">Нужна консультация<ArrowUpRight /></a>
            </div>
            <div className="recommendations">
              {recommendations.map(item => (
                <button key={item.productId} type="button" onClick={() => openRecommendation(item.productId)}>
                  <span className="recommendation-tag">{item.tag}</span>
                  <strong>{item.title}</strong>
                  <span className="recommendation-text">{item.text}</span>
                  <span className="recommendation-arrow"><ArrowUpRight /></span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="catalog section-shell" id="catalog" aria-labelledby="catalog-title">
          <div className="catalog-top">
            <div>
              <p className="section-label">ПРОДУКЦИЯ</p>
              <h2 id="catalog-title">Система EKZICOL</h2>
            </div>
            <p>От подготовки основания до финальной укладки. Выберите категорию и откройте карточку продукта.</p>
          </div>
          <div className="catalog-toolbar">
            <div className="filters" role="group" aria-label="Фильтр продукции">
              {(['Все', 'Клеи', 'Грунты'] as Filter[]).map(item => (
                <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>
              ))}
            </div>
            <span>{visibleProducts.length} {visibleProducts.length === 4 || visibleProducts.length === 3 ? 'продукта' : 'продуктов'}</span>
          </div>
          <div className="product-grid">
            {visibleProducts.map(product => (
              <article className="product-card" key={product.id}>
                <button className="product-image" type="button" onClick={() => setDetailProduct(product)} aria-label={`Подробнее о ${product.name}`}>
                  <span className="product-category">{product.category}</span>
                  <img src={product.image} alt={`EKZICOL ${product.name}`} width="1000" height="1000" loading="lazy" />
                  <span className="product-pack"><Package size={15} />{product.pack}</span>
                </button>
                <div className="product-body">
                  <p className="product-kind">{product.kind}</p>
                  <h3>{product.name}</h3>
                  <p className="product-short">{product.short}</p>
                  <div className="product-price">{formatPrice(product.price)}</div>
                  <div className="product-actions">
                    <button type="button" className="button button--outline" onClick={() => setDetailProduct(product)}>Подробнее</button>
                    <button type="button" className="request-icon" aria-label={`Запросить ${product.name}`} onClick={() => requestProduct(product)}><ArrowUpRight /></button>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="price-note">Цены перенесены с действующего сайта EKZICOL. Актуальность и наличие подтвердите у PARKETPRO перед заказом.</p>
        </section>

        <section className="technology" id="technology" aria-labelledby="technology-title">
          <div className="section-shell">
            <div className="technology-top">
              <p className="section-label">ТЕХНОЛОГИЯ</p>
              <h2 id="technology-title">Результат начинается<br />с правильной технологии.</h2>
            </div>
            <div className="steps">
              <article><Layers3 /><span>01</span><h3>Подготовить</h3><p>Оценить основание, очистить и высушить поверхность. Подобрать грунт под её состояние.</p></article>
              <article><Wrench /><span>02</span><h3>Нанести</h3><p>Следовать инструкции выбранного состава, использовать подходящий инструмент и соблюдать условия нанесения.</p></article>
              <article><ShieldCheck /><span>03</span><h3>Зафиксировать</h3><p>Уложить покрытие и выдержать рекомендованное время до нагрузки и дальнейших работ.</p></article>
            </div>
          </div>
        </section>

        <section className="faq section-shell" aria-labelledby="faq-title">
          <div className="faq-intro">
            <p className="section-label">ПЕРЕД НАЧАЛОМ РАБОТ</p>
            <h2 id="faq-title">Коротко<br />о важном.</h2>
            <p>Не нашли ответ? Позвоните — специалист поможет с выбором системы.</p>
            <a className="text-link" href="tel:+74996488777">+7 499 648-87-77<ArrowUpRight /></a>
          </div>
          <div className="faq-list">
            {faq.map(item => (
              <details key={item.question}>
                <summary>{item.question}<Plus /></summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="contacts" id="contacts" aria-labelledby="contacts-title">
          <div className="section-shell contacts-inner">
            <div className="contacts-copy">
              <p className="section-label section-label--light">PARKETPRO · МОСКВА</p>
              <h2 id="contacts-title">Подберём систему<br />под вашу задачу.</h2>
              <p>Опишите покрытие и основание. Форма подготовит письмо — вы проверите его перед отправкой через свою почтовую программу.</p>
              <div className="contact-links">
                <a href="tel:+74996488777"><Phone /><span><small>Позвонить</small>+7 499 648-87-77</span></a>
                <a href="mailto:info@parket-pro.com"><Mail /><span><small>Написать</small>info@parket-pro.com</span></a>
                <div><MapPin /><span><small>Город</small>Москва</span></div>
                <div><Clock3 /><span><small>Режим работы</small>пн–пт 09:30–19:00<br />сб–вс 09:30–17:00</span></div>
              </div>
            </div>
            <form className="request-form" onSubmit={handleSubmit} noValidate>
              <label>Ваше имя<input value={form.name} onChange={event => updateForm('name', event.target.value)} placeholder="Как к вам обращаться" autoComplete="name" required /></label>
              <label>Телефон<input type="tel" value={form.phone} onChange={event => updateForm('phone', event.target.value)} placeholder="+7 999 000-00-00" autoComplete="tel" required /></label>
              <label>Продукт<span className="select-wrap"><select value={form.product} onChange={event => updateForm('product', event.target.value)} required><option value="" disabled>Выберите продукт</option><option value="Нужна консультация">Нужна консультация</option>{products.map(product => <option key={product.id} value={product.name}>{product.name}</option>)}</select><ArrowRight /></span></label>
              <label>Задача<textarea rows={3} value={form.message} onChange={event => updateForm('message', event.target.value)} placeholder="Покрытие, площадь, основание" /></label>
              {formStatus === 'error' && <p className="form-message form-message--error" role="alert">Укажите имя, телефон не короче 10 цифр и выберите продукт.</p>}
              {formStatus === 'ready' && <div className="form-message form-message--success" role="status"><CheckCircle2 /><p><strong>Запрос подготовлен.</strong><br />Откройте письмо и отправьте его через свою почту.</p><a className="button button--yellow" href={mailto}>Открыть письмо<Mail size={18} /></a></div>}
              <button className="button button--yellow form-submit" type="submit">Подготовить запрос<ArrowRight /></button>
              <small className="form-hint">Данные никуда не отправляются автоматически.</small>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-shell footer-inner">
          <a className="footer-brand" href="#main" aria-label="EKZICOL — наверх">EKZICOL<span>PROFESSIONAL FLOORING SYSTEMS</span></a>
          <nav aria-label="Навигация в подвале">{navItems.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}</nav>
          <a className="footer-top" href="#main">Наверх<ArrowUpRight /></a>
          <p>© 2026 EKZICOL · PARKETPRO</p>
        </div>
      </footer>

      <Dialog.Root open={detailProduct !== null} onOpenChange={open => { if (!open) setDetailProduct(null) }}>
        <Dialog.Portal>
          <Dialog.Overlay className="dialog-overlay" />
          <Dialog.Content className="product-dialog">
            {detailProduct && <>
              <Dialog.Close className="dialog-close" aria-label="Закрыть окно"><X /></Dialog.Close>
              <div className={`dialog-image ${['primer-turbo', 'ms-quartz'].includes(detailProduct.id) ? 'dialog-image--photo' : ''}`}><img src={detailProduct.image} alt={`EKZICOL ${detailProduct.name}`} width="1000" height="1000" /></div>
              <div className="dialog-content">
                <p className="section-label">ПАСПОРТ ПРОДУКТА</p>
                <Dialog.Title>{detailProduct.name}</Dialog.Title>
                <Dialog.Description>{detailProduct.kind}</Dialog.Description>
                <p className="dialog-description">{detailProduct.description}</p>
                <div className="dialog-meta"><div><span>Фасовка</span><strong>{detailProduct.pack}</strong></div><div><span>Стоимость</span><strong>{formatPrice(detailProduct.price)}</strong></div></div>
                <h3>Область применения</h3>
                <ul>{detailProduct.suitable.map(item => <li key={item}><Check />{item}</li>)}</ul>
                <div className="dialog-features">{detailProduct.features.map(item => <span key={item}>{item}</span>)}</div>
                <p className="dialog-note">Точные расход, условия и технологию применения подтвердите по инструкции или у специалиста.</p>
                <button className="button button--dark" type="button" onClick={() => requestProduct(detailProduct)}>Запросить продукт<ArrowRight /></button>
              </div>
            </>}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  )
}
