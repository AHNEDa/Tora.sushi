'use client'

import { useEffect, useMemo, useState } from 'react'
import Image from 'next/image'
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronDown, Clock3, MapPin, Menu as MenuIcon, Minus, Phone, Plus, Search, ShoppingBag, Trash2, X } from 'lucide-react'

import { categoryImages } from '@/lib/category-images'

type Price = number | [number, number]
type MenuItem = { name: string; price: Price }
type MenuSection = { id: string; title: string; subtitle?: string; items: MenuItem[] }
type CartItem = { id: string; name: string; price: number; size?: string; quantity: number }

const makeItems = (items: [string, Price][]): MenuItem[] => items.map(([name, price]) => ({ name, price }))
const menuItemId = (section: MenuSection, item: MenuItem) => `${section.id}-${item.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`
const SOCIAL_LINKS = {
  instagram: 'https://instagram.com/mrbanana_coffee_boba?dmpr=YTd6Y2owMjY1ZXgw',
  facebook: 'https://facebook.com/Mr.banana.EGY?sfnsn=scwspwa&mibextid=RUbZ1f',
  tiktok: 'https://www.tiktok.com/@mr.bnana1?_r=1&_t=ZS-9Bs6v1hFC6A',
}
const CONTACT_PHONE = '+201108510886'

const menuSections: MenuSection[] = [
  { id: 'special-rolls', title: 'Special Rolls', subtitle: '5 pieces per roll', items: makeItems([
    ['Philadelphia Roll', 165], ['Newstyle Roll', 185], ['California Roll', 160], ['Crispy Shrimp Roll', 170], ['Crispy Salmon Roll', 175], ['Hanami Roll', 185], ['Tora Roll', 190], ['Green Dragon Roll', 165], ['Red Dragon Roll', 170], ['Maguro Roll', 185], ['Sriracha Orenji Roll', 185], ['Rainbow Roll', 200], ['Midori Roll', 185], ['Pinkpanther Roll', 175], ['Beast Roll', 190],
  ]) },
  { id: 'fried-rolls', title: 'Fried Rolls', subtitle: '6 pieces per roll', items: makeItems([
    ['Spicy Lemon', 155], ['Spider', 160], ['Crunchy Salmon', 160], ['Crunchy Shrimp', 160], ['Crunchy Crab', 155], ['Halloween', 180], ['Volcano Shrimp', 165], ['Tiger', 180], ['Tami', 170], ['Craby', 160], ['Fried Maguro', 175], ['Ebi', 165],
  ]) },
  { id: 'maki', title: 'Maki', subtitle: '5 pieces', items: makeItems([['Salmon Maki', 135], ['Shrimp Maki', 105], ['Crab Maki', 85], ['Cucumber Maki', 45], ['Avocado Maki', 65], ['Shrimp Tempura Maki', 105], ['Tuna Maki', 135]]) },
  { id: 'ura-maki', title: 'Ura Maki', subtitle: '5 pieces', items: makeItems([['Ura Salmon', 135], ['Ura Shrimp', 130], ['Ura Tuna', 125], ['Ura Crab', 110], ['Ura Shrimp Tempura', 130], ['Ura Salmon Tempura', 135]]) },
  { id: 'sashimi', title: 'Sashimi', subtitle: '4 pieces', items: makeItems([['Tuna Sashimi', 255], ['Crab Sashimi', 155], ['Salmon Sashimi', 265], ['Shrimp Sashimi', 195], ['Smoked Flowers', 275], ['Flamed Salmon', 280], ['Tuna Tataki', 270], ['Carpaccio', 285]]) },
  { id: 'salads', title: 'Salads', items: makeItems([['Kani Salad', 140], ['Tofu Avocado Salad', 155], ['Sunomono Salad', 135], ['Salmon & Tuna Salad', 175]]) },
  { id: 'soups', title: 'Soups', items: makeItems([['Tom Yum Soup', 135], ['Miso Soup', 115], ['Suimono Soup', 130]]) },
  { id: 'appetizers', title: 'Appetizers', items: makeItems([['Shrimp Spring Rolls', 135], ['Chicken Spring Rolls', 120], ['Vegetable Spring Rolls', 105], ['Shrimp Dynamite', 185], ['Smokey Crabs', 170], ['Fried Salmon', 190]]) },
  { id: 'noodles', title: 'Noodles', items: makeItems([['Shrimp Noodles', 225], ['Chicken Noodles', 195], ['Seafood Noodles', 245]]) },
  { id: 'oshi', title: 'Oshi Sushi', subtitle: '3 pieces', items: makeItems([['Oshi Salmon', 135], ['Oshi Tuna', 135], ['Oshi Shrimp', 125], ['Oshi Shrimp Tempura', 140], ['Oshi Salmon Tempura', 145], ['Oshi Crab', 110], ['Oshi Mix', 145], ['Spicy Tuna Oshi', 140]]) },
  { id: 'nigiri', title: 'Nigiri Sushi', subtitle: '2 pieces', items: makeItems([['Salmon Nigiri', 90], ['Tuna Nigiri', 90], ['Shrimp Nigiri', 85], ['Crab Nigiri', 80], ['Spicy Salmon Nigiri', 100], ['Spicy Tuna Nigiri', 100], ['Shrimp Tempura Nigiri', 105], ['Crab Tempura Nigiri', 105], ['Salmon Tempura Nigiri', 115], ['Volcano Nigiri', 110]]) },
  { id: 'temaki', title: 'Temaki', subtitle: '1 piece', items: makeItems([['Salmon Temaki', 145], ['Spicy Tuna Temaki', 145], ['Shrimp Temaki', 135], ['Shrimp Tempura Temaki', 155], ['Crab Temaki', 130]]) },
  { id: 'gunkan', title: 'Gunkan', subtitle: '1 piece', items: makeItems([['Salmon Gunkan', 75], ['Tuna Gunkan', 75], ['Shrimp Gunkan', 70], ['Shrimp Tempura Gunkan', 85], ['Crab Gunkan', 70], ['Caviar Gunkan', 100]]) },
  { id: 'combos', title: 'Combo Shell', items: makeItems([['Combo 11 · 11 pieces', 329], ['Combo 22 · 22 pieces', 649], ['Combo 44 · 44 pieces', 1099], ['Combo 66 · 66 pieces', 1799], ['Combo 100 · 100 pieces', 2499]]) },
  { id: 'sushi-extras', title: 'Sushi Extras', items: makeItems([['Teriyaki Sauce', 30], ['Spicy Mayonnaise', 30], ['Lemon Mayonnaise', 30], ['Sweet Chili Sauce', 30], ['Ponzu Sauce', 30], ['Crab Paste', 35], ['Cream Cheese', 35], ['Sriracha', 30], ['Ginger', 25], ['Wasabi', 25], ['Soy Sauce', 25]]) },
  { id: 'matcha', title: 'Matcha', items: makeItems([['Classic Matcha', 170], ['Iced Latte Matcha', 170], ['Frappe Matcha', 180], ['Coconut Vanilla Matcha', 185], ['Strawberry Cream Matcha', 190], ['Salted Honey Matcha Latte', 195]]) },
  { id: 'fresh-juice', title: 'Fresh Juice', items: makeItems([['Mango', 97], ['Strawberry', 97], ['Banana Milk', 105], ['Guava', 97], ['Watermelon', 97], ['Lemon Mint', 90], ['Dates Milk', 105], ['Avocado', 120], ['Kiwi', 115], ['Pomegranate', 95]]) },
  { id: 'frappe', title: 'Frappe', subtitle: 'Choose small or large', items: makeItems([['Latte Frappe', [115, 125]], ['Mocha Frappe', [120, 135]], ['Nutella Frappe', [120, 135]], ['Lotus Frappe', [120, 135]], ['Pistachio Frappe', [130, 145]], ['Caramel Frappe', [120, 135]], ['Oreo Frappe', [125, 135]], ['Strawberry Frappe', [125, 135]], ['Tiramisu Frappe', [140, 150]], ['Cookies Frappe', [135, 145]]]) },
  { id: 'coffee', title: 'Coffee', subtitle: 'Choose a size where available', items: makeItems([['Turkish Coffee', [57, 63]], ['Spiced Turkish Coffee', [65, 70]], ['French Coffee', 83], ['Hazelnut Coffee', 90], ['Nutella Coffee', 90], ['Espresso', [57, 65]], ['Espresso Bonbon', [73, 80]], ['Avocado Espresso', [74, 80]], ['Cortado', [75, 85]], ['Latte', 80], ['Cappuccino', 85], ['Spanish Latte', 85], ['Caramel Macchiato', 95], ['Mocha', 90], ['American Coffee', 89], ['Flat White', 95], ['Nescafé', 85], ['Tiramisu Latte', 110]]) },
  { id: 'iced-coffee', title: 'Iced Coffee', subtitle: 'Choose small or large', items: makeItems([['Iced Tiramisu Latte', [140, 184]], ['Iced Latte', [105, 113]], ['Iced Cappuccino', [110, 118]], ['Iced Mocha', [115, 125]], ['Iced Pistachio Latte', [125, 140]], ['Iced Caramel Macchiato', [125, 140]], ['Iced Spanish Latte', [130, 140]], ['Iced Americano', [95, 110]]]) },
  { id: 'desserts', title: 'Desserts', items: makeItems([['Molten Cake', 120], ['Cheesecake', 120], ['San Sebastián', 140], ['Brownies', 115], ['Donuts', 75], ['Tiramisu Cake', 130]]) },
  { id: 'milkshakes', title: 'Milkshakes', items: makeItems([['Vanilla', 110], ['Chocolate', 120], ['Blueberry', 120], ['Strawberry', 120], ['Mango', 120], ['Espresso', 150], ['Tiramisu', 155], ['Pistachio', 155], ['Brownie', 155], ['Oreo', 135], ['Snickers', 150], ['Brownies', 155], ['Nutella Milkshake', 120], ['Taro Milkshake', 150], ['Kinder', 125], ['Caramel', 120]]) },
  { id: 'cafe-extras', title: 'Café Extras', items: makeItems([['Espresso Shot', 35], ['Milk', 35], ['Honey', 38], ['Flavor', 43], ['Sauce', 45], ['Whipped Cream', 43], ['Ice Cream Scoop', 45], ['Nuts', 54], ['Boba', 35]]) },
  { id: 'hot-drinks', title: 'Hot Drinks', items: makeItems([['Classic Tea', 43], ['Green Tea', 43], ['Flavored Tea', 43], ['Milk Tea', 65], ['Zarda Tea', 85], ['Strawberry Milk Tea', 95], ['Hot Cider', 75], ['Herbal Tea', 103], ['Vitamin C Drink', 83], ['Cinnamon Milk', 83], ['Sahlab', 80], ['Hot Chocolate', 90], ['Herbs', 55], ['Mix Herbs', 65]]) },
  { id: 'mojito', title: 'Mojito', items: makeItems([['Classic Mojito', 105], ['Blue Sky', 115], ['Sunshine', 115], ['Roseberry', 120], ['Blueberry', 120], ['Passion Fruit', 120], ['Mix Berry', 120], ['Red Bull Mojito', 145], ['Green Apple', 115], ['Electric Lemon', 120]]) },
  { id: 'iced-tea', title: 'Iced Tea', items: makeItems([['Peach', 120], ['Strawberry', 120], ['Green Apple', 120], ['Passion Fruit', 120], ['Lemon', 120]]) },
  { id: 'soft-drinks', title: 'Soft Drinks', items: makeItems([['Water', 25], ['Pepsi', 65], ['7up', 65], ['Fayrouz', 70], ['Schweppes', 65], ['Birell', 70], ['Coca-Cola', 75], ['Red Bull', 105]]) },
]

type MenuTab = 'sushi' | 'drinks'

const menuGroups: Record<MenuTab, string[]> = {
  sushi: ['special-rolls', 'fried-rolls', 'maki', 'ura-maki', 'sashimi', 'salads', 'soups', 'appetizers', 'noodles', 'oshi', 'nigiri', 'temaki', 'gunkan', 'combos', 'sushi-extras'],
  drinks: ['matcha', 'fresh-juice', 'frappe', 'coffee', 'iced-coffee', 'desserts', 'milkshakes', 'cafe-extras', 'hot-drinks', 'mojito', 'iced-tea', 'soft-drinks'],
}

const countMenuItems = (tab: MenuTab) => menuSections.filter((section) => menuGroups[tab].includes(section.id)).reduce((total, section) => total + section.items.length, 0)

const money = (amount: number) => `${amount.toLocaleString('en-EG')} EGP`

function whatsappLink(items: CartItem[], total: number) {
  const lines = items.map((item) => `• ${item.name}${item.size ? ` (${item.size})` : ''} × ${item.quantity} — ${money(item.price * item.quantity)}`)
  const text = `Hello TORA, I’d like to place this order:\n\n${lines.join('\n')}\n\nTotal: ${money(total)}\n\nPlease confirm availability and delivery details.`
  return `https://wa.me/${CONTACT_PHONE.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`
}

export default function Home() {
  const [search, setSearch] = useState('')
  const [openSections, setOpenSections] = useState<Set<string>>(() => new Set())
  const [activeMenu, setActiveMenu] = useState<MenuTab>('sushi')
  const [cart, setCart] = useState<CartItem[]>([])
  const [addedItemId, setAddedItemId] = useState<string | null>(null)
  const [cartOpen, setCartOpen] = useState(false)
  const [mobileMenu, setMobileMenu] = useState(false)
  const [sizes, setSizes] = useState<Record<string, number>>({})
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const filteredSections = useMemo(() => {
    const query = search.trim().toLowerCase()
    const selectedSections = menuSections.filter((section) => menuGroups[activeMenu].includes(section.id))
    if (!query) return selectedSections
    return selectedSections.map((section) => ({ ...section, items: section.items.filter((item) => item.name.toLowerCase().includes(query) || section.title.toLowerCase().includes(query)) })).filter((section) => section.items.length > 0)
  }, [activeMenu, search])


  useEffect(() => {
    if (!cartOpen) return

    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const panel = document.querySelector<HTMLElement>('.cart-panel')
    const focusableSelector = 'a[href], button:not([disabled]), select:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
    panel?.querySelector<HTMLElement>(focusableSelector)?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setCartOpen(false)
        return
      }
      if (event.key !== 'Tab' || !panel) return

      const focusable = Array.from(panel.querySelectorAll<HTMLElement>(focusableSelector))
      if (!focusable.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      previousFocus?.focus()
    }
  }, [cartOpen])

  function toggleSection(sectionId: string) {
    setOpenSections((current) => {
      const next = new Set(current)
      if (next.has(sectionId)) next.delete(sectionId)
      else next.add(sectionId)
      return next
    })
  }

  function addToCart(section: MenuSection, item: MenuItem) {
    const id = menuItemId(section, item)
    const sizeIndex = sizes[id] ?? 0
    const price = typeof item.price === 'number' ? item.price : item.price[sizeIndex]
    const size = typeof item.price === 'number' ? undefined : (sizeIndex === 0 ? 'Small' : 'Large')
    setCart((current) => {
      const existing = current.find((entry) => entry.id === id && entry.size === size)
      if (existing) return current.map((entry) => entry === existing ? { ...entry, quantity: entry.quantity + 1 } : entry)
      return [...current, { id, name: item.name, price, size, quantity: 1 }]
    })
    setAddedItemId(id)
    window.setTimeout(() => setAddedItemId((current) => current === id ? null : current), 800)
  }

  function changeQuantity(id: string, size: string | undefined, change: number) {
    setCart((current) => current.map((item) => item.id === id && item.size === size ? { ...item, quantity: item.quantity + change } : item).filter((item) => item.quantity > 0))
  }

  return (
    <>
      <div className="splash" role="status" aria-label="Loading TORA restaurant">
        <Image unoptimized className="splash-mark" src="/images/tora-logo.jpeg" alt="" aria-hidden="true" width={132} height={132} preload />
        <strong>TORA</strong>
        <small>SUSHI · CAFÉ</small>
        <div className="splash-track" aria-hidden="true"><i /></div>
      </div>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="TORA home"><img className="brand-logo" src="/images/tora-logo.jpeg" alt="TORA tiger logo" width={38} height={38} decoding="async" /><span className="brand-name">TORA<small>SUSHI · CAFÉ</small></span><img className="brand-sushi-mark" src="/images/sushi-mark.png" alt="" aria-hidden="true" width={28} height={28} decoding="async" /></a>
        <nav className={mobileMenu ? 'nav open' : 'nav'} aria-label="Main navigation">
          <a href="#menu" onClick={() => setMobileMenu(false)}>Menu</a><a href="#visit" onClick={() => setMobileMenu(false)}>Find us</a>
          <button className="nav-order" onClick={() => setCartOpen(true)}><ShoppingBag size={15} /> Your order <span className="cart-count">{cartCount}</span></button>
        </nav>
        <button className="menu-toggle" aria-label={mobileMenu ? 'Close navigation' : 'Open navigation'} onClick={() => setMobileMenu(!mobileMenu)}>{mobileMenu ? <X /> : <MenuIcon />}</button>
      </header>
      <main id="top">
        <section className="hero">
          <div className="hero-copy"><span className="eyebrow"><i /> A LITTLE TOKYO IN YOUR DAY</span><h1>Made slowly.<br /><em>Enjoyed</em> together.</h1><p>Thoughtful sushi, a very good cup of coffee, and all your TORA favourites — ready to order.</p><div className="hero-actions"><a className="button button-orange" href="#menu">Explore the full menu <ArrowDown size={16} /></a><a className="text-link" href="#visit">Find us <ArrowRight size={15} /></a></div><div className="hero-note"><span className="note-star">✳</span><span>FRESHNESS · CARE · BALANCE<small>Thoughtful in every detail</small></span></div></div>
          <div className="hero-visual"><Image unoptimized className="hero-image" src="/images/tora-hero.png" alt="TORA sushi bar identity with sushi beneath a Japanese torii gate and cherry blossoms" fill preload loading="eager" sizes="(max-width: 560px) 95vw, (max-width: 800px) 46vw, 50vw" /><div className="image-label"><span>01 / THE TORA WAY</span><span>CRAFTED WITH CARE</span></div><div className="hero-stamp">T<br /><small>SUSHI</small></div></div>
          <div className="hero-bottom"><span>SCROLL TO DISCOVER</span><span className="scroll-line"/><span>Alexandria· EGYPT</span></div>
        </section>
        <section className="ticker" aria-label="TORA values"><div>GOOD FOOD <b>+</b> GOOD DRINKS<b>+</b> GOOD FOOD <b>+</b> GOOD DRINKS<b>+</b> GOOD FOOD <b>+</b></div></section>
        <section className="menu-section" id="menu">
          <div className="section-heading"><div><span className="eyebrow">THE COMPLETE TORA MENU</span><h2>Find your<br /><em>favourite.</em></h2></div><p>Browse every dish, drink and little extra. Add what you like to your bag, then send your complete order to us on WhatsApp.</p></div>
          <div className="menu-switch" role="group" aria-label="Choose a menu">
            <button type="button" className={`menu-switch-card ${activeMenu === 'sushi' ? 'selected' : ''}`} aria-pressed={activeMenu === 'sushi'} onClick={() => { setActiveMenu('sushi'); setSearch('') }}>
              <Image unoptimized src="/images/tora-hero.png" alt="" fill sizes="(max-width: 560px) 44vw, 30vw" />
              <span className="menu-switch-copy"><strong>Sushi menu</strong><small></small></span><span className="menu-switch-count">{countMenuItems('sushi')} items <ArrowRight size={15}/></span>
            </button>
            <button type="button" className={`menu-switch-card ${activeMenu === 'drinks' ? 'selected' : ''}`} aria-pressed={activeMenu === 'drinks'} onClick={() => { setActiveMenu('drinks'); setSearch('') }}>
              <Image unoptimized src="/images/tora-drink-menu.png" alt="" fill sizes="(max-width: 560px) 44vw, 30vw" />
              <span className="menu-switch-copy"><strong>Drinks & café</strong><small></small></span><span className="menu-switch-count">{countMenuItems('drinks')} items <ArrowRight size={15}/></span>
            </button>
          </div>
          <div className="menu-tools"><label className="menu-search"><Search size={18} aria-hidden="true"/><span className="sr-only">Search the menu</span><input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder={activeMenu === 'sushi' ? 'Search sushi, rolls, plates…' : 'Search drinks, coffee, desserts…'} /></label><span className="menu-count">{filteredSections.reduce((sum, section) => sum + section.items.length, 0)} menu favourites</span></div>
          <nav className="menu-categories" aria-label={`${activeMenu === 'sushi' ? 'Sushi' : 'Drinks'} categories`}>{filteredSections.map((section) => <button key={section.id} type="button" aria-expanded={openSections.has(section.id)} onClick={() => { setSearch(''); setOpenSections((current) => new Set(current).add(section.id)); document.getElementById(section.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }}>{section.title}</button>)}</nav>
          {filteredSections.length ? <div className="menu-catalog">{filteredSections.map((section) => {
            const isOpen = openSections.has(section.id)
            return <section className={`menu-category${isOpen ? ' is-open' : ''}`} id={section.id} key={section.id}>
              <button type="button" className={`category-heading${categoryImages[section.id] ? ' has-image' : ''}`} aria-expanded={isOpen} aria-controls={`menu-items-${section.id}`} onClick={() => toggleSection(section.id)}>
                {categoryImages[section.id] && <span className="category-thumb"><Image unoptimized src={categoryImages[section.id]} alt="" fill loading="lazy" sizes="(max-width: 640px) 90vw, (max-width: 1100px) 45vw, 560px" /></span>}
                <span className="category-heading-copy"><span className="eyebrow">TORA MENU</span><span className="category-title" role="heading" aria-level={3}>{section.title}</span></span>
                {section.subtitle && <span className="category-subtitle">{section.subtitle}</span>}
                <span className="category-total">{section.items.length} items</span>
                <ChevronDown className="category-chevron" size={18} aria-hidden="true" />
              </button>
              {isOpen && <div className="menu-items" id={`menu-items-${section.id}`}>{section.items.map((item) => { const id = menuItemId(section, item); const price = item.price; const hasSizes = Array.isArray(price); const selectedSize = sizes[id] ?? 0; const isAdded = addedItemId === id; return <article className="menu-item" key={id}><div className="menu-item-copy"><h4>{item.name}</h4>{hasSizes && <span className="menu-size-label">Small / Large</span>}</div><div className="menu-item-action">{hasSizes ? <label className="size-picker"><span className="sr-only">Choose size for {item.name}</span><select value={selectedSize} onChange={(event) => setSizes((current) => ({ ...current, [id]: Number(event.target.value) }))}><option value={0}>S · {price[0]}</option><option value={1}>L · {price[1]}</option></select></label> : <strong className="item-price">{money(price as number)}</strong>}<button className={`add-item${isAdded ? ' is-added' : ''}`} type="button" onClick={() => addToCart(section, item)} aria-label={isAdded ? `${item.name} added to order` : `Add ${item.name} to order`}>{isAdded ? <Check size={17} aria-hidden="true" /> : <Plus size={17} aria-hidden="true" />}</button></div></article>})}</div>}
            </section>
          })}</div> : <div className="menu-empty"><Search size={22}/><p>No menu items match “{search}”. Try another search.</p></div>}
          <div className="menu-footnote"><span>Prices in EGP · items and availability may vary</span><span>Choose any item to add it to your order</span></div>
          <div className="menu-pdf-card"><div><span className="eyebrow">SEE THE FULL MENU</span><h3>Every dish, in pictures.</h3><p>Browse the illustrated TORA menu as a PDF.</p></div><a href="/tora-menu.pdf" target="_blank" rel="noopener noreferrer">View the photo menu <ArrowUpRight size={16} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a></div>
        </section>
        <section className="visit-section" id="visit"><div className="visit-top"><span className="eyebrow">YOUR TABLE IS WAITING</span><span className="visit-kanji">SUSHI · CAFÉ</span></div><div className="visit-main"><div><h2>We&apos;ve Got the Experience. <em>You&apos;ve Got the Appetite.</em></h2><p></p></div><div className="visit-details"><div><MapPin size={18}/><span><strong>Find TORA</strong><small>Open our location in Google Maps</small></span><a href="https://maps.app.goo.gl/9Hq5r9mmm16UPDbQ7" target="_blank" rel="noopener noreferrer" aria-label="Open TORA on Google Maps"><ArrowUpRight size={17}/></a></div><div><Clock3 size={18}/><span><strong>Opening hours</strong><small>Check today’s hours on Google Maps</small></span></div><div><Phone size={18}/><span><strong>Call us</strong><small><a href={`tel:${CONTACT_PHONE}`} aria-label={`Call TORA at ${CONTACT_PHONE}`}>{CONTACT_PHONE}</a></small></span></div><button className="button visit-order" onClick={() => setCartOpen(true)}>Review your order <ShoppingBag size={16}/></button></div></div><div className="visit-bottom"><span>TORA · SUSHI & CAFÉ</span><span>SEE YOU SOON — UNTIL NEXT TIME</span></div></section>
      </main>
      <footer className="footer"><a className="brand" href="#top" aria-label="TORA home"><img className="brand-logo" src="/images/tora-logo.jpeg" alt="TORA tiger logo" width={38} height={38} loading="lazy" decoding="async" /><span className="brand-name">TORA<small>SUSHI · CAFÉ</small></span></a><div className="footer-socials"><a href={SOCIAL_LINKS.instagram} aria-label="Instagram" target="_blank" rel="noopener noreferrer"><img src="/images/social/instagram.svg" alt="" width={18} height={18} loading="lazy" decoding="async" /></a><a href={SOCIAL_LINKS.facebook} aria-label="Facebook" target="_blank" rel="noopener noreferrer"><img src="/images/social/facebook.svg" alt="" width={18} height={18} loading="lazy" decoding="async" /></a><a href={SOCIAL_LINKS.tiktok} aria-label="TikTok" target="_blank" rel="noopener noreferrer"><img src="/images/social/tiktok.svg" alt="" width={18} height={18} loading="lazy" decoding="async" /></a></div><small>© 2026 TORA</small><a className="footer-credit" href="https://elnady-portofolio.vercel.app" target="_blank" rel="noopener noreferrer">Made by <strong>ZONTAX</strong></a></footer>
      {cartCount > 0 && <button className="mobile-order" onClick={() => setCartOpen(true)}><span><ShoppingBag size={18}/> View order · {cartCount} {cartCount === 1 ? 'item' : 'items'}</span><strong>{money(cartTotal)}</strong></button>}
      {cartOpen && <div className="cart-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setCartOpen(false) }}><aside className="cart-panel" role="dialog" aria-modal="true" aria-labelledby="cart-title"><div className="cart-header"><div><span className="eyebrow">TORA · YOUR ORDER</span><h2 id="cart-title">Your bag <span>{cartCount}</span></h2></div><button type="button" className="cart-close" onClick={() => setCartOpen(false)} aria-label="Close your order"><X size={21}/></button></div>{cart.length ? <><div className="cart-lines">{cart.map((item) => <article className="cart-line" key={`${item.id}-${item.size ?? 'regular'}`}><div className="cart-line-copy"><h3>{item.name}</h3>{item.size && <span>{item.size}</span>}<strong>{money(item.price * item.quantity)}</strong></div><div className="quantity-control"><button type="button" aria-label={`Remove one ${item.name}`} onClick={() => changeQuantity(item.id, item.size, -1)}><Minus size={14}/></button><span>{item.quantity}</span><button type="button" aria-label={`Add one ${item.name}`} onClick={() => changeQuantity(item.id, item.size, 1)}><Plus size={14}/></button></div></article>)}</div><div className="cart-summary"><div><span>Subtotal</span><strong>{money(cartTotal)}</strong></div><p>Delivery fee, if applicable, will be confirmed on WhatsApp.</p><a className="checkout-button" href={whatsappLink(cart, cartTotal)} target="_blank" rel="noopener noreferrer">Continue on WhatsApp <ArrowUpRight size={17}/></a><button type="button" className="clear-cart" onClick={() => setCart([])}><Trash2 size={14}/> Clear order</button></div></> : <div className="cart-empty"><ShoppingBag size={30}/><h3>Your bag is waiting</h3><p>Add something delicious from the menu to get started.</p><button type="button" className="button button-orange" onClick={() => setCartOpen(false)}>Explore the menu <ArrowDown size={15}/></button></div>}</aside></div>}
    </>
  )
}
