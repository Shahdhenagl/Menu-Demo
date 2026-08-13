/* Reference-grounded page: long public restaurant menu, black/gold palette, centered hero, pill categories, dense food-card grid, and cart drawer. */
import { useMemo, useState } from "react";
import { ChevronDown, Globe2, Minus, Plus, Search, ShoppingBag, Sun, X } from "lucide-react";

const logo = "/manus-storage/logo_05aaa0e3.png";
const imagePaths = [
  "/manus-storage/1_3f1293da.jpg", "/manus-storage/1518_59e8ad33.jpg", "/manus-storage/1518_1__df9b0e35.jpg", "/manus-storage/170_6e05ded6.jpg", "/manus-storage/1869_3a50787b.jpg", "/manus-storage/1955_e80ccd13.jpg", "/manus-storage/1982_15109ff3.jpg", "/manus-storage/2182_e38aa70c.jpg", "/manus-storage/2508_3a91cbca.jpg", "/manus-storage/265_0963473a.jpg", "/manus-storage/2774_2ab93385.jpg", "/manus-storage/2849_77585385.jpg", "/manus-storage/292_0fb36737.jpg", "/manus-storage/30_756a0d60.jpg", "/manus-storage/3070_2722b9a5.jpg", "/manus-storage/3106_c036d9e5.jpg", "/manus-storage/3254_97dbe38d.jpg", "/manus-storage/3338_3b912b5a.jpg", "/manus-storage/3614_45fb89a0.jpg", "/manus-storage/4129_4d791c8b.jpg", "/manus-storage/5002_5fdf5e16.jpg", "/manus-storage/505_1a631902.jpg", "/manus-storage/5511_e29b5d81.jpg", "/manus-storage/5719_2dfcadb0.jpg", "/manus-storage/5869_e8ce06d1.jpg", "/manus-storage/6245_5ad544e8.jpg", "/manus-storage/635_3254959a.jpg", "/manus-storage/642_11001f35.jpg", "/manus-storage/652_1a042547.jpg", "/manus-storage/6831_ce7c5306.jpg", "/manus-storage/687_2357e553.jpg", "/manus-storage/6903_6b8c971b.jpg", "/manus-storage/7643_821e2cc8.jpg", "/manus-storage/8769_cc4b22a2.jpg", "/manus-storage/9148_d724d08a.jpg", "/manus-storage/9487_d8d9ace0.jpg",
];

const names = ["تشكن فاجح ساندوتش", "كلاسيك برجر", "ميريديان برجر", "تشكن فاهيتا", "تشكن ريدج هالبينو", "دبل تشيز برجر", "ساندوتش كفتة", "شيش طاووق رانش", "تشكن تريكي", "تشكن ماك تشيز المونزو", "تشكن دوريتوس رانش باستا", "جبري صالحي أبو جريل", "تشكن رانش", "تشكن مشروم", "برجر سموكي", "باستا ألفريدو", "بيتزا خضار", "بيتزا تشكن", "كريسبي تشكن", "وجبة ميكس جريل", "برجر كلاسيك", "تشكن باربكيو", "مكرونة وايت صوص", "تشكن سبايسي", "وجبة عائلية", "بيتزا مارجريتا", "سلطة سيزر", "سلطة فتوش", "شوربة كريمة", "أرز بسمتي", "بطاطس تشيلي", "ناجتس تشكن", "وجبة أطفال", "حلوى الشوكولاتة", "تشيز كيك", "كوكيز دافئ"];
const categories = ["الكل", "الفطار", "التسوية", "المقبلات والأطفال", "السلطات", "البيتزا", "الباستا", "البرجر", "السندوتشات", "الأطباق الرئيسية", "المشروبات", "الحلو"];
const categoryFor = (index: number) => index < 6 ? "البرجر" : index < 12 ? "السندوتشات" : index < 18 ? "البيتزا" : index < 24 ? "الأطباق الرئيسية" : index < 30 ? "المقبلات والأطفال" : "الحلو";
const prices = [180, 180, 200, 180, 180, 190, 150, 180, 165, 200, 220, 225, 190, 210, 200, 185, 220, 230, 180, 320, 190, 210, 200, 220, 350, 180, 120, 110, 95, 140, 75, 130, 160, 120, 145, 90];

type CartItem = { id: number; name: string; price: number; image: string; qty: number };

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("الكل");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const [location, setLocation] = useState("الفرع الرئيسي");
  const items = useMemo(() => names.map((name, index) => ({ id: index, name, price: prices[index], image: imagePaths[index], category: categoryFor(index) })).filter((item) => (activeCategory === "الكل" || item.category === activeCategory) && item.name.includes(search)), [activeCategory, search]);
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const addToCart = (item: (typeof items)[number]) => setCart((current) => { const found = current.find((entry) => entry.id === item.id); return found ? current.map((entry) => entry.id === item.id ? { ...entry, qty: entry.qty + 1 } : entry) : [...current, { ...item, qty: 1 }]; });
  const changeQty = (id: number, delta: number) => setCart((current) => current.flatMap((item) => item.id === id ? (item.qty + delta <= 0 ? [] : [{ ...item, qty: item.qty + delta }]) : [item]));

  return <div className="menu-page" dir="rtl">
    <div className="promo-bar">خصم ١٠٪ على جميع وجبات المشويات بمناسبة الصيف! <span>العرض الفجائي: اطلب طبقين رئيسيين واحصل على الحلوى مجانًا!</span></div>
    <header className="menu-header"><div className="header-actions"><button className="language-button" onClick={() => setLanguageOpen(!languageOpen)}><Globe2 size={15} /> English</button><button className="theme-button" aria-label="تغيير الوضع"><Sun size={16} /></button>{languageOpen && <div className="language-popover">العربية<br />English</div>}</div><div className="brand"><img src={logo} alt="Meridian" /><div><strong>Meridian</strong><small>SINCE 2005</small></div></div></header>
    <main className="menu-main">
      <section className="menu-intro"><p>✦ أهلاً بكم في ميريديان · منذ ٢٠٠٥ ✦</p><h1>تذوق المعنى الحقيقي للضيافة</h1><span>استمتع بتجربة طعام فريدة وقائمة طعام تفاعلية فاخرة</span><div className="search-field"><Search size={17} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="إبحث عن طبقك المفضل..." /></div></section>
      <div className="order-switch"><button className="active">المنظم</button><button>البار</button></div>
      <div className="category-scroll">{categories.map((category) => <button key={category} className={activeCategory === category ? "active" : ""} onClick={() => setActiveCategory(category)}>{category}{category === "الكل" && <span>●</span>}</button>)}</div>
      <section className="menu-grid">{items.map((item) => <article className="menu-card" key={item.id}><img src={item.image} alt={item.name} loading="lazy" /><div className="card-content"><h2>{item.name}</h2><div className="card-bottom"><strong><small>ج.م</small> {item.price}</strong><button onClick={() => { addToCart(item); setCartOpen(true); }}><ShoppingBag size={13} /> إضافة للسلة</button></div></div></article>)}</section>
      {items.length === 0 && <div className="no-results">لم نعثر على صنف بهذا الاسم.</div>}
    </main>
    <button className="floating-cart" onClick={() => setCartOpen(true)}><ShoppingBag size={20} /><span>{cartCount || "السلة"}</span></button>
    {cartOpen && <div className="cart-backdrop" onClick={() => setCartOpen(false)}><aside className="cart-drawer" onClick={(e) => e.stopPropagation()}><div className="cart-title"><div><p>طلبك الحالي</p><h2>السلة <span>{cartCount} أصناف</span></h2></div><button onClick={() => setCartOpen(false)}><X size={19} /></button></div>{cart.length === 0 ? <div className="empty-cart">السلة فارغة<br /><small>أضف صنفًا من المنيو للبدء</small></div> : <>{cart.map((item) => <div className="cart-item" key={item.id}><img src={item.image} alt="" /><div><strong>{item.name}</strong><span>{item.price} ج.م</span><div><button onClick={() => changeQty(item.id, -1)}><Minus size={12} /></button><b>{item.qty}</b><button onClick={() => changeQty(item.id, 1)}><Plus size={12} /></button></div></div></div>)}<div className="cart-total"><span>الإجمالي</span><strong>{cartTotal} ج.م</strong></div><button className="checkout-button" onClick={() => alert("هذه نسخة عرض — سيتم تفعيل إتمام الطلب عند ربط قاعدة البيانات")}>متابعة الطلب</button></>}</aside></div>}
    <footer className="menu-footer"><img src={logo} alt="" /><strong>Meridian</strong><span>تجربة طعام تليق بكم</span><small>© 2026 Meridian Restaurant</small></footer>
  </div>;
}
