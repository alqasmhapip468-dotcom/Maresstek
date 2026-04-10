import { useState, useEffect, useRef } from "react";

const GEMINI_API_KEY = "AIzaSyAANqsGQdphMw8h-Zpv-BUQHnRJtzdXxkA";

const translations = {
  ar: {
    dir: "rtl",
    siteName: "مرصتك",
    slogan: "سوقك في لبنتك",
    search: "ابحث عن سيارة، عقار، إلكترونيات...",
    searchBtn: "بحث",
    addListing: "أضف إعلانك",
    login: "تسجيل الدخول",
    register: "إنشاء حساب",
    categories: "التصنيفات",
    featuredAds: "إعلانات مميزة",
    latestAds: "أحدث الإعلانات",
    cars: "سيارات",
    realestate: "عقارات",
    electronics: "إلكترونيات",
    furniture: "أثاث",
    jobs: "وظائف",
    other: "أخرى",
    contact: "تواصل عبر واتساب",
    call: "اتصل",
    report: "إبلاغ عن إعلان",
    similarAds: "إعلانات مشابهة",
    pricing: "الباقات والاشتراكات",
    free: "مجاني",
    trader: "تاجر",
    premium: "بريميوم",
    perMonth: "/شهر",
    chooseplan: "اختر الباقة",
    paycontact: "للدفع تواصل معنا عبر واتساب",
    adminPhone: "48877092",
    dashboard: "لوحة التحكم",
    myads: "إعلاناتي",
    active: "نشطة",
    expired: "منتهية",
    views: "مشاهدة",
    logout: "تسجيل الخروج",
    admin: "الإدارة",
    verified: "موثق",
    verifiedBadge: "✓ حساب موثق",
    postAd: "نشر إعلان",
    title: "العنوان",
    description: "الوصف",
    price: "السعر",
    city: "المدينة",
    category: "الفئة",
    images: "الصور",
    submit: "نشر الإعلان",
    boost: "تمييز الإعلان",
    boostPrice: "100MRU",
    filterCity: "المدينة",
    filterPrice: "السعر",
    filterCondition: "الحالة",
    new: "جديد",
    used: "مستعمل",
    sortLatest: "الأحدث",
    sortCheapest: "الأرخص",
    sortFeatured: "المميز",
    noResults: "لا توجد نتائج",
    home: "الرئيسية",
    aiAssistant: "المساعد الذكي",
    aiPlaceholder: "اسأل عن هذا المنتج...",
    aiSend: "إرسال",
    aiPremiumOnly: "هذه الميزة متاحة فقط للمعلنين بريميوم",
    currency: "MRU",
    nouakchott: "نواكشوط",
    nouadhibou: "نواذيبو",
    rosso: "روصو",
    kiffa: "كيفه",
    kaedi: "كيهيدي",
    zouerate: "زويرات",
    atar: "أطار",
    selectCity: "اختر المدينة",
    phone: "رقم الهاتف",
    password: "كلمة المرور",
    name: "الاسم",
    accountType: "نوع الحساب",
    individual: "فرد",
    business: "تاجر",
    haveAccount: "لديك حساب؟",
    noAccount: "ليس لديك حساب؟",
    forgotPass: "نسيت كلمة المرور؟",
    verifyAccount: "توثيق الحساب",
    uploadId: "ارفع بطاقة الهوية",
    uploadTrade: "ارفع السجل التجاري (اختياري)",
    shopAddress: "عنوان المحل",
    requestVerify: "طلب التوثيق",
    pendingVerify: "طلبك قيد المراجعة",
    approveVerify: "قبول التوثيق",
    rejectVerify: "رفض التوثيق",
    allAds: "جميع الإعلانات",
    pendingAds: "إعلانات معلقة",
    reportedAds: "الإعلانات المبلغ عنها",
    users: "المستخدمون",
    revenue: "الدخل",
    thisMonth: "هذا الشهر",
    totalUsers: "إجمالي المستخدمين",
    totalAds: "إجمالي الإعلانات",
    deleteAd: "حذف الإعلان",
    approveAd: "قبول الإعلان",
    lang: "FR",
    whatsapp: "واتساب",
    manageStore: "إدارة المتجر",
    storeLogo: "شعار المتجر",
    storeDesc: "وصف المتجر",
    storeLink: "رابط المتجر",
    saveStore: "حفظ",
    subscriptionEnd: "انتهاء الاشتراك",
    renewSub: "تجديد الاشتراك",
    featuredLeft: "الإعلانات المميزة المتبقية",
    editAd: "تعديل",
    deleteAdBtn: "حذف",
    boostAd: "تمييز",
    adStats: "إحصائيات",
    contactWhatsapp: "للتواصل والدفع",
  },
  fr: {
    dir: "ltr",
    siteName: "Marsatk",
    slogan: "Votre marché en poche",
    search: "Chercher voiture, immobilier, électronique...",
    searchBtn: "Rechercher",
    addListing: "Ajouter annonce",
    login: "Connexion",
    register: "Créer compte",
    categories: "Catégories",
    featuredAds: "Annonces vedettes",
    latestAds: "Dernières annonces",
    cars: "Voitures",
    realestate: "Immobilier",
    electronics: "Électronique",
    furniture: "Mobilier",
    jobs: "Emplois",
    other: "Autre",
    contact: "Contacter via WhatsApp",
    call: "Appeler",
    report: "Signaler l'annonce",
    similarAds: "Annonces similaires",
    pricing: "Forfaits & Abonnements",
    free: "Gratuit",
    trader: "Commerçant",
    premium: "Premium",
    perMonth: "/mois",
    chooseplan: "Choisir",
    paycontact: "Pour payer, contactez-nous sur WhatsApp",
    adminPhone: "48877092",
    dashboard: "Tableau de bord",
    myads: "Mes annonces",
    active: "Active",
    expired: "Expirée",
    views: "vues",
    logout: "Déconnexion",
    admin: "Administration",
    verified: "Vérifié",
    verifiedBadge: "✓ Compte vérifié",
    postAd: "Publier annonce",
    title: "Titre",
    description: "Description",
    price: "Prix",
    city: "Ville",
    category: "Catégorie",
    images: "Images",
    submit: "Publier",
    boost: "Mettre en avant",
    boostPrice: "100MRU",
    filterCity: "Ville",
    filterPrice: "Prix",
    filterCondition: "État",
    new: "Neuf",
    used: "Occasion",
    sortLatest: "Plus récent",
    sortCheapest: "Moins cher",
    sortFeatured: "En vedette",
    noResults: "Aucun résultat",
    home: "Accueil",
    aiAssistant: "Assistant IA",
    aiPlaceholder: "Posez une question sur ce produit...",
    aiSend: "Envoyer",
    aiPremiumOnly: "Cette fonctionnalité est réservée aux annonceurs Premium",
    currency: "MRU",
    nouakchott: "Nouakchott",
    nouadhibou: "Nouadhibou",
    rosso: "Rosso",
    kiffa: "Kiffa",
    kaedi: "Kaédi",
    zouerate: "Zouérate",
    atar: "Atar",
    selectCity: "Choisir ville",
    phone: "Téléphone",
    password: "Mot de passe",
    name: "Nom",
    accountType: "Type de compte",
    individual: "Particulier",
    business: "Commerçant",
    haveAccount: "Déjà un compte?",
    noAccount: "Pas de compte?",
    forgotPass: "Mot de passe oublié?",
    verifyAccount: "Vérifier le compte",
    uploadId: "Télécharger CNI",
    uploadTrade: "Télécharger registre commerce (optionnel)",
    shopAddress: "Adresse du magasin",
    requestVerify: "Demander vérification",
    pendingVerify: "Demande en cours",
    approveVerify: "Approuver",
    rejectVerify: "Rejeter",
    allAds: "Toutes les annonces",
    pendingAds: "Annonces en attente",
    reportedAds: "Annonces signalées",
    users: "Utilisateurs",
    revenue: "Revenus",
    thisMonth: "Ce mois",
    totalUsers: "Utilisateurs total",
    totalAds: "Annonces total",
    deleteAd: "Supprimer",
    approveAd: "Approuver",
    lang: "AR",
    whatsapp: "WhatsApp",
    manageStore: "Gérer boutique",
    storeLogo: "Logo boutique",
    storeDesc: "Description boutique",
    storeLink: "Lien boutique",
    saveStore: "Enregistrer",
    subscriptionEnd: "Fin abonnement",
    renewSub: "Renouveler",
    featuredLeft: "Mises en avant restantes",
    editAd: "Modifier",
    deleteAdBtn: "Supprimer",
    boostAd: "Mettre en avant",
    adStats: "Statistiques",
    contactWhatsapp: "Contact & Paiement",
  }
};

const SAMPLE_ADS = [
  { id: 1, title: "تويوتا لاندكروزر 2020", titleFr: "Toyota Land Cruiser 2020", price: 15000, currency: "MRU", city: "nouakchott", category: "cars", condition: "used", views: 342, featured: true, verified: true, plan: "premium", seller: "أحمد ولد محمد", sellerFr: "Ahmed Ould Mohamed", phone: "22012345", desc: "سيارة بحالة ممتازة، قطعت 80,000 كيلومتر، مكيف، جلد، كاميرا خلفية", descFr: "Voiture en excellent état, 80 000 km, climatisé, cuir, caméra de recul", image: "🚗", date: "2024-01-15" },
  { id: 2, title: "شقة للإيجار في تفرغ زينه", titleFr: "Appartement à louer Tevragh Zeina", price: 800, currency: "MRU", city: "nouakchott", category: "realestate", condition: "new", views: 218, featured: true, verified: false, plan: "trader", seller: "فاطمة بنت سيدي", sellerFr: "Fatima Bint Sidi", phone: "22098765", desc: "شقة 3 غرف وصالة، الطابق الثاني، بالقرب من المدارس والمستشفى", descFr: "Appartement 3 chambres + salon, 2ème étage, proche écoles et hôpital", image: "🏠", date: "2024-01-14" },
  { id: 3, title: "آيفون 15 برو ماكس", titleFr: "iPhone 15 Pro Max", price: 2500, currency: "MRU", city: "nouadhibou", category: "electronics", condition: "new", views: 567, featured: false, verified: true, plan: "premium", seller: "محمد سالم", sellerFr: "Mohamed Salem", phone: "22055555", desc: "آيفون 15 برو ماكس 256 جيجا، لم يستخدم، مع الكرتون الأصلي وكل الملحقات", descFr: "iPhone 15 Pro Max 256Go, jamais utilisé, avec boîte originale", image: "📱", date: "2024-01-13" },
  { id: 4, title: "طقم غرفة نوم كامل", titleFr: "Chambre à coucher complète", price: 450, currency: "MRU", city: "rosso", category: "furniture", condition: "used", views: 89, featured: false, verified: false, plan: "free", seller: "مريم منت إبراهيم", sellerFr: "Mariam Mint Ibrahim", phone: "22033333", desc: "طقم غرفة نوم خشب طبيعي، حالة جيدة جداً، 5 قطع", descFr: "Chambre à coucher en bois naturel, très bon état, 5 pièces", image: "🛏️", date: "2024-01-12" },
  { id: 5, title: "مطلوب مهندس مدني", titleFr: "Ingénieur civil recherché", price: 3000, currency: "MRU", city: "nouakchott", category: "jobs", condition: "new", views: 445, featured: true, verified: true, plan: "premium", seller: "شركة البناء الحديث", sellerFr: "Société Construction Moderne", phone: "22011111", desc: "نبحث عن مهندس مدني بخبرة 5 سنوات على الأقل، راتب + سكن + سيارة", descFr: "Ingénieur civil 5 ans d'expérience minimum, salaire + logement + voiture", image: "💼", date: "2024-01-11" },
  { id: 6, title: "هيونداي سوناتا 2019", titleFr: "Hyundai Sonata 2019", price: 8500, currency: "MRU", city: "kiffa", category: "cars", condition: "used", views: 123, featured: false, verified: false, plan: "free", seller: "عبد الله ولد سيدي", sellerFr: "Abdellah Ould Sidi", phone: "22044444", desc: "سيارة نظيفة، محرك سليم، بدون حوادث", descFr: "Voiture propre, moteur en bon état, sans accidents", image: "🚘", date: "2024-01-10" },
];

const USERS = [
  { id: 1, name: "أحمد ولد محمد", phone: "22012345", plan: "premium", verified: true, joinDate: "2023-06-01", ads: 12 },
  { id: 2, name: "فاطمة بنت سيدي", phone: "22098765", plan: "trader", verified: false, joinDate: "2023-08-15", ads: 5 },
  { id: 3, name: "محمد سالم", phone: "22055555", plan: "premium", verified: true, joinDate: "2023-09-01", ads: 8 },
  { id: 999, name: "Admin", phone: "48877092", plan: "premium", verified: true, joinDate: "2023-01-01", ads: 0, isAdmin: true },
];

export default function App() {
  const [lang, setLang] = useState("ar");
  const t = translations[lang];
  const [page, setPage] = useState("home");
  const [currentUser, setCurrentUser] = useState(null);
  const [ads, setAds] = useState(SAMPLE_ADS);
  const [users, setUsers] = useState(USERS);
  const [selectedAd, setSelectedAd] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFilters, setSearchFilters] = useState({ city: "", category: "", condition: "", minPrice: "", maxPrice: "", sort: "latest" });
  const [notification, setNotification] = useState(null);
  const [mobileMenu, setMobileMenu] = useState(false);

  const showNotification = (msg, type = "success") => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const navigateTo = (p, ad = null) => {
    setPage(p);
    if (ad) setSelectedAd(ad);
    setMobileMenu(false);
    window.scrollTo(0, 0);
  };

  const handleLogin = (phone, pass) => {
    const user = users.find(u => u.phone === phone);
    if (user) {
      setCurrentUser(user);
      navigateTo("home");
      showNotification(lang === "ar" ? "مرحباً بك!" : "Bienvenue!");
    } else {
      showNotification(lang === "ar" ? "بيانات خاطئة" : "Données incorrectes", "error");
    }
  };

  const handleRegister = (data) => {
    const newUser = { id: Date.now(), name: data.name, phone: data.phone, plan: "free", verified: false, joinDate: new Date().toISOString().split("T")[0], ads: 0 };
    setUsers(prev => [...prev, newUser]);
    setCurrentUser(newUser);
    navigateTo("home");
    showNotification(lang === "ar" ? "تم إنشاء حسابك بنجاح!" : "Compte créé avec succès!");
  };

  const handlePostAd = (adData) => {
    const newAd = { ...adData, id: Date.now(), views: 0, featured: false, verified: currentUser?.verified || false, plan: currentUser?.plan || "free", seller: currentUser?.name, sellerFr: currentUser?.name, phone: currentUser?.phone, date: new Date().toISOString().split("T")[0] };
    setAds(prev => [newAd, ...prev]);
    navigateTo("dashboard");
    showNotification(lang === "ar" ? "تم نشر إعلانك!" : "Annonce publiée!");
  };

  const handleBoostAd = (adId) => {
    setAds(prev => prev.map(a => a.id === adId ? { ...a, featured: true } : a));
    showNotification(lang === "ar" ? "تم تمييز إعلانك!" : "Annonce mise en avant!");
  };

  const handleDeleteAd = (adId) => {
    setAds(prev => prev.filter(a => a.id !== adId));
    showNotification(lang === "ar" ? "تم حذف الإعلان" : "Annonce supprimée");
  };

  const handleVerifyUser = (userId) => {
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, verified: true } : u));
    showNotification(lang === "ar" ? "تم توثيق الحساب" : "Compte vérifié");
  };

  const filteredAds = ads.filter(ad => {
    const query = searchQuery.toLowerCase();
    const matchTitle = (lang === "ar" ? ad.title : (ad.titleFr || ad.title)).toLowerCase().includes(query);
    const matchCity = !searchFilters.city || ad.city === searchFilters.city;
    const matchCat = !searchFilters.category || ad.category === searchFilters.category;
    const matchCond = !searchFilters.condition || ad.condition === searchFilters.condition;
    const matchMin = !searchFilters.minPrice || ad.price >= Number(searchFilters.minPrice);
    const matchMax = !searchFilters.maxPrice || ad.price <= Number(searchFilters.maxPrice);
    return matchTitle && matchCity && matchCat && matchCond && matchMin && matchMax;
  }).sort((a, b) => {
    if (searchFilters.sort === "cheapest") return a.price - b.price;
    if (searchFilters.sort === "featured") return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    return new Date(b.date) - new Date(a.date);
  });

  const userAds = currentUser ? ads.filter(a => a.phone === currentUser.phone) : [];

  const cities = ["nouakchott", "nouadhibou", "rosso", "kiffa", "kaedi", "zouerate", "atar"];
  const categories = ["cars", "realestate", "electronics", "furniture", "jobs", "other"];
  const catIcons = { cars: "🚗", realestate: "🏠", electronics: "📱", furniture: "🛋️", jobs: "💼", other: "📦" };

  return (
    <div dir={t.dir} style={{ fontFamily: t.dir === "rtl" ? "'Noto Sans Arabic', 'Cairo', sans-serif" : "'Poppins', sans-serif", background: "#0a0a0a", minHeight: "100vh", color: "#fff" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;600;700;900&family=Poppins:wght@300;400;600;700;900&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #111; }
        ::-webkit-scrollbar-thumb { background: #1a7a4a; border-radius: 3px; }
        body { background: #0a0a0a; }
        .btn-primary { background: linear-gradient(135deg, #1a7a4a, #0d5c37); color: #fff; border: none; padding: 12px 28px; border-radius: 12px; cursor: pointer; font-weight: 700; font-size: 14px; transition: all 0.3s; box-shadow: 0 4px 20px rgba(26,122,74,0.4); }
        .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 30px rgba(26,122,74,0.6); }
        .btn-gold { background: linear-gradient(135deg, #d4af37, #f0c040, #b8860b); color: #000; border: none; padding: 12px 28px; border-radius: 12px; cursor: pointer; font-weight: 700; font-size: 14px; transition: all 0.3s; box-shadow: 0 4px 20px rgba(212,175,55,0.4); }
        .btn-gold:hover { transform: translateY(-2px); box-shadow: 0 8px 30px rgba(212,175,55,0.6); }
        .btn-outline { background: transparent; color: #1a7a4a; border: 2px solid #1a7a4a; padding: 10px 24px; border-radius: 12px; cursor: pointer; font-weight: 600; font-size: 14px; transition: all 0.3s; }
        .btn-outline:hover { background: #1a7a4a; color: #fff; }
        .btn-danger { background: #c0392b; color: #fff; border: none; padding: 8px 16px; border-radius: 8px; cursor: pointer; font-size: 12px; }
        .btn-sm { padding: 8px 16px; font-size: 12px; border-radius: 8px; }
        .card { background: linear-gradient(145deg, #151515, #1a1a1a); border: 1px solid #222; border-radius: 16px; overflow: hidden; transition: all 0.3s; }
        .card:hover { border-color: #1a7a4a44; transform: translateY(-4px); box-shadow: 0 12px 40px rgba(26,122,74,0.2); }
        .verified-card { border: 1.5px solid #d4af37 !important; background: linear-gradient(145deg, #1a1a0f, #15150a) !important; }
        .verified-card:hover { box-shadow: 0 12px 40px rgba(212,175,55,0.25) !important; }
        .featured-badge { background: linear-gradient(135deg, #d4af37, #f0c040); color: #000; padding: 3px 10px; border-radius: 20px; font-size: 11px; font-weight: 700; }
        .verified-badge { background: linear-gradient(135deg, #d4af37, #f0c040); color: #000; padding: 3px 10px; border-radius: 20px; font-size: 11px; font-weight: 700; }
        .input-field { width: 100%; background: #111; border: 1.5px solid #2a2a2a; color: #fff; padding: 12px 16px; border-radius: 12px; font-size: 14px; outline: none; transition: border-color 0.3s; }
        .input-field:focus { border-color: #1a7a4a; }
        .select-field { width: 100%; background: #111; border: 1.5px solid #2a2a2a; color: #fff; padding: 12px 16px; border-radius: 12px; font-size: 14px; outline: none; }
        .nav-link { color: #aaa; text-decoration: none; font-weight: 500; padding: 8px 12px; border-radius: 8px; cursor: pointer; transition: all 0.2s; }
        .nav-link:hover { color: #1a7a4a; background: #1a7a4a11; }
        .gradient-text { background: linear-gradient(135deg, #1a7a4a, #2ecc71); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
        .gold-gradient-text { background: linear-gradient(135deg, #d4af37, #f0c040, #b8860b); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
        .glow-green { box-shadow: 0 0 20px rgba(26,122,74,0.3); }
        .stat-card { background: linear-gradient(145deg, #151515, #1c1c1c); border: 1px solid #252525; border-radius: 16px; padding: 20px; }
        .hero-bg { background: radial-gradient(ellipse at 20% 50%, #0d3a20 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, #0a2a14 0%, transparent 50%), #0a0a0a; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:0.5; } }
        @keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }
        .animate-fade-up { animation: fadeUp 0.6s ease forwards; }
        .gold-shimmer { background: linear-gradient(90deg, #d4af37, #f0c040, #d4af37, #b8860b, #d4af37); background-size: 300% 100%; animation: shimmer 3s infinite; -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
        .grid-2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; }
        .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
        .grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
        @media(max-width:768px) { .grid-2,.grid-3,.grid-4 { grid-template-columns: 1fr; } .hide-mobile { display:none!important; } }
        @media(max-width:1024px) { .grid-4 { grid-template-columns: repeat(2,1fr); } .grid-3 { grid-template-columns: repeat(2,1fr); } }
        .tag { display: inline-block; background: #1a7a4a22; color: #2ecc71; border: 1px solid #1a7a4a44; padding: 3px 10px; border-radius: 20px; font-size: 11px; font-weight: 600; }
        .notification { position: fixed; top: 80px; ${t.dir === "rtl" ? "right" : "left"}: 20px; z-index: 9999; padding: 14px 24px; border-radius: 12px; font-weight: 600; font-size: 14px; animation: fadeUp 0.3s ease; box-shadow: 0 8px 30px rgba(0,0,0,0.5); }
        .notif-success { background: linear-gradient(135deg, #1a7a4a, #0d5c37); }
        .notif-error { background: linear-gradient(135deg, #c0392b, #a93226); }
        .sidebar { width: 260px; background: #111; min-height: calc(100vh - 64px); padding: 24px 0; border-${t.dir === "rtl" ? "left" : "right"}: 1px solid #222; }
        .sidebar-link { display: flex; align-items: center; gap: 12px; padding: 12px 24px; color: #888; cursor: pointer; transition: all 0.2s; font-size: 14px; font-weight: 500; }
        .sidebar-link:hover, .sidebar-link.active { color: #2ecc71; background: #1a7a4a11; border-${t.dir === "rtl" ? "right" : "left"}: 3px solid #1a7a4a; }
        .gold-store { background: linear-gradient(145deg, #1a1a08, #1f1f0a); border: 2px solid #d4af37; border-radius: 20px; padding: 30px; position: relative; overflow: hidden; }
        .gold-store::before { content: ''; position: absolute; top: -50%; left: -50%; width: 200%; height: 200%; background: radial-gradient(circle, rgba(212,175,55,0.05) 0%, transparent 60%); pointer-events: none; }
        .price-tag { font-size: 22px; font-weight: 900; color: #2ecc71; }
        .mobile-menu-btn { display: none; background: none; border: none; color: #fff; font-size: 24px; cursor: pointer; }
        @media(max-width:768px) { .mobile-menu-btn { display: block; } }
        .whatsapp-float { position: fixed; bottom: 24px; ${t.dir === "rtl" ? "left" : "right"}: 24px; background: #25D366; width: 56px; height: 56px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 28px; cursor: pointer; box-shadow: 0 4px 20px rgba(37,211,102,0.5); z-index: 999; transition: transform 0.3s; }
        .whatsapp-float:hover { transform: scale(1.1); }
        .section-title { font-size: 24px; font-weight: 800; margin-bottom: 20px; }
        .divider { border: none; border-top: 1px solid #222; margin: 24px 0; }
        table { width: 100%; border-collapse: collapse; }
        th { background: #151515; padding: 12px; text-align: ${t.dir === "rtl" ? "right" : "left"}; color: #888; font-size: 12px; font-weight: 600; text-transform: uppercase; }
        td { padding: 12px; border-bottom: 1px solid #1a1a1a; color: #ccc; font-size: 13px; }
        tr:hover td { background: #121212; }
        .tab { padding: 10px 20px; cursor: pointer; border-bottom: 2px solid transparent; color: #888; font-weight: 600; font-size: 13px; transition: all 0.2s; }
        .tab.active { color: #2ecc71; border-bottom-color: #2ecc71; }
      `}</style>

      {/* Notification */}
      {notification && <div className={`notification ${notification.type === "error" ? "notif-error" : "notif-success"}`}>{notification.msg}</div>}

      {/* Navbar */}
      <Navbar t={t} lang={lang} setLang={setLang} currentUser={currentUser} navigateTo={navigateTo} page={page} mobileMenu={mobileMenu} setMobileMenu={setMobileMenu} />

      {/* WhatsApp Float */}
      <div className="whatsapp-float" onClick={() => window.open(`https://wa.me/222${t.adminPhone}`, "_blank")} title={t.whatsapp}>💬</div>

      {/* Pages */}
      {page === "home" && <HomePage t={t} lang={lang} ads={ads} navigateTo={navigateTo} setSearchQuery={setSearchQuery} setSearchFilters={setSearchFilters} searchQuery={searchQuery} currentUser={currentUser} cities={cities} categories={categories} catIcons={catIcons} />}
      {page === "search" && <SearchPage t={t} lang={lang} ads={filteredAds} navigateTo={navigateTo} searchQuery={searchQuery} setSearchQuery={setSearchQuery} searchFilters={searchFilters} setSearchFilters={setSearchFilters} cities={cities} categories={categories} />}
      {page === "listing" && selectedAd && <ListingPage t={t} lang={lang} ad={selectedAd} navigateTo={navigateTo} ads={ads} />}
      {page === "login" && <LoginPage t={t} lang={lang} navigateTo={navigateTo} onLogin={handleLogin} />}
      {page === "register" && <RegisterPage t={t} lang={lang} navigateTo={navigateTo} onRegister={handleRegister} />}
      {page === "post" && currentUser && <PostAdPage t={t} lang={lang} currentUser={currentUser} navigateTo={navigateTo} onPost={handlePostAd} cities={cities} categories={categories} catIcons={catIcons} />}
      {page === "post" && !currentUser && navigateTo("login")}
      {page === "pricing" && <PricingPage t={t} lang={lang} navigateTo={navigateTo} currentUser={currentUser} />}
      {page === "dashboard" && currentUser && <DashboardPage t={t} lang={lang} currentUser={currentUser} userAds={userAds} navigateTo={navigateTo} onBoost={handleBoostAd} onDelete={handleDeleteAd} onLogout={() => { setCurrentUser(null); navigateTo("home"); }} />}
      {page === "admin" && currentUser?.isAdmin && <AdminPage t={t} lang={lang} ads={ads} users={users} onDelete={handleDeleteAd} onVerify={handleVerifyUser} />}
      {page === "verify" && currentUser && <VerifyPage t={t} lang={lang} currentUser={currentUser} navigateTo={navigateTo} showNotification={showNotification} />}
    </div>
  );
}

// ─── NAVBAR ───────────────────────────────────────────────
function Navbar({ t, lang, setLang, currentUser, navigateTo, page, mobileMenu, setMobileMenu }) {
  return (
    <nav style={{ position: "sticky", top: 0, zIndex: 100, background: "rgba(10,10,10,0.95)", backdropFilter: "blur(20px)", borderBottom: "1px solid #1a1a1a", height: 64, display: "flex", alignItems: "center", padding: "0 24px", justifyContent: "space-between" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
        <div onClick={() => navigateTo("home")} style={{ cursor: "pointer", display: "flex", flexDirection: "column", lineHeight: 1 }}>
          <span style={{ fontSize: 22, fontWeight: 900, background: "linear-gradient(135deg,#1a7a4a,#2ecc71)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{t.siteName}</span>
          <span style={{ fontSize: 10, color: "#555", fontWeight: 400 }}>{t.slogan}</span>
        </div>
        <div className="hide-mobile" style={{ display: "flex", gap: 4 }}>
          <span className="nav-link" onClick={() => navigateTo("home")} style={{ color: page === "home" ? "#2ecc71" : "" }}>{t.home}</span>
          <span className="nav-link" onClick={() => navigateTo("pricing")} style={{ color: page === "pricing" ? "#2ecc71" : "" }}>{t.pricing}</span>
          {currentUser?.isAdmin && <span className="nav-link" onClick={() => navigateTo("admin")} style={{ color: "#d4af37" }}>{t.admin}</span>}
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <button className="btn-outline btn-sm hide-mobile" onClick={() => setLang(lang === "ar" ? "fr" : "ar")} style={{ padding: "6px 14px" }}>{t.lang}</button>
        {currentUser ? (
          <>
            <span className="hide-mobile" style={{ color: "#888", fontSize: 13 }}>{currentUser.name}</span>
            {currentUser.verified && <span className="verified-badge hide-mobile" style={{ fontSize: 10 }}>✓</span>}
            <button className="btn-primary btn-sm hide-mobile" onClick={() => navigateTo("dashboard")}>{t.dashboard}</button>
          </>
        ) : (
          <>
            <button className="btn-outline btn-sm hide-mobile" onClick={() => navigateTo("login")}>{t.login}</button>
            <button className="btn-primary btn-sm hide-mobile" onClick={() => navigateTo("register")}>{t.register}</button>
          </>
        )}
        <button className="btn-primary btn-sm" onClick={() => navigateTo("post")}>+ {t.addListing}</button>
        <button className="mobile-menu-btn" onClick={() => setMobileMenu(!mobileMenu)}>☰</button>
      </div>
      {mobileMenu && (
        <div style={{ position: "absolute", top: 64, left: 0, right: 0, background: "#111", borderBottom: "1px solid #222", padding: 20, display: "flex", flexDirection: "column", gap: 12, zIndex: 200 }}>
          <span className="nav-link" onClick={() => navigateTo("home")}>{t.home}</span>
          <span className="nav-link" onClick={() => navigateTo("pricing")}>{t.pricing}</span>
          {currentUser?.isAdmin && <span className="nav-link" onClick={() => navigateTo("admin")}>{t.admin}</span>}
          {currentUser ? <span className="nav-link" onClick={() => navigateTo("dashboard")}>{t.dashboard}</span> : <>
            <span className="nav-link" onClick={() => navigateTo("login")}>{t.login}</span>
            <span className="nav-link" onClick={() => navigateTo("register")}>{t.register}</span>
          </>}
          <button className="btn-outline btn-sm" onClick={() => setLang(lang === "ar" ? "fr" : "ar")} style={{ width: "fit-content" }}>{t.lang}</button>
        </div>
      )}
    </nav>
  );
}

// ─── HOME PAGE ────────────────────────────────────────────
function HomePage({ t, lang, ads, navigateTo, setSearchQuery, setSearchFilters, searchQuery, currentUser, cities, categories, catIcons }) {
  const [localSearch, setLocalSearch] = useState("");
  const featuredAds = ads.filter(a => a.featured);
  const latestAds = ads.slice(0, 6);

  const handleSearch = () => {
    setSearchQuery(localSearch);
    navigateTo("search");
  };

  return (
    <div>
      {/* Hero */}
      <div className="hero-bg" style={{ padding: "80px 24px 60px", textAlign: "center" }}>
        <div className="animate-fade-up" style={{ maxWidth: 700, margin: "0 auto" }}>
          <div style={{ fontSize: 13, color: "#1a7a4a", fontWeight: 600, marginBottom: 16, letterSpacing: 2, textTransform: "uppercase" }}>🌿 {t.siteName} — {t.slogan}</div>
          <h1 style={{ fontSize: "clamp(32px,6vw,64px)", fontWeight: 900, lineHeight: 1.1, marginBottom: 24 }}>
            <span className="gradient-text">{lang === "ar" ? "سوقك المحلي" : "Votre marché local"}</span><br />
            <span style={{ color: "#fff" }}>{lang === "ar" ? "في راحة يدك" : "dans votre poche"}</span>
          </h1>
          <p style={{ color: "#888", fontSize: 16, marginBottom: 40 }}>{lang === "ar" ? "ابحث عن أفضل العروض في موريتانيا" : "Trouvez les meilleures offres en Mauritanie"}</p>
          <div style={{ display: "flex", gap: 12, maxWidth: 600, margin: "0 auto", background: "#111", borderRadius: 16, padding: 8, border: "1px solid #222" }}>
            <input className="input-field" placeholder={t.search} value={localSearch} onChange={e => setLocalSearch(e.target.value)} onKeyDown={e => e.key === "Enter" && handleSearch()} style={{ flex: 1, background: "transparent", border: "none", padding: "8px 12px" }} />
            <button className="btn-primary" onClick={handleSearch}>{t.searchBtn}</button>
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div style={{ background: "#111", borderTop: "1px solid #1a1a1a", borderBottom: "1px solid #1a1a1a", padding: "16px 24px", display: "flex", justifyContent: "center", gap: 48, flexWrap: "wrap" }}>
        {[{ n: ads.length + "+" , l: lang === "ar" ? "إعلان" : "annonces" }, { n: "3", l: lang === "ar" ? "مدن" : "villes" }, { n: "500+", l: lang === "ar" ? "مستخدم" : "utilisateurs" }].map((s, i) => (
          <div key={i} style={{ textAlign: "center" }}>
            <div style={{ fontSize: 24, fontWeight: 900, color: "#2ecc71" }}>{s.n}</div>
            <div style={{ fontSize: 12, color: "#555" }}>{s.l}</div>
          </div>
        ))}
      </div>

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 24px" }}>
        {/* Categories */}
        <h2 className="section-title">{t.categories}</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))", gap: 12, marginBottom: 48 }}>
          {categories.map(cat => (
            <div key={cat} onClick={() => { setSearchFilters(f => ({ ...f, category: cat })); navigateTo("search"); }} className="card" style={{ padding: 20, textAlign: "center", cursor: "pointer" }}>
              <div style={{ fontSize: 32, marginBottom: 8 }}>{catIcons[cat]}</div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#ccc" }}>{t[cat]}</div>
              <div style={{ fontSize: 11, color: "#555", marginTop: 4 }}>{ads.filter(a => a.category === cat).length}</div>
            </div>
          ))}
        </div>

        {/* Featured Ads */}
        {featuredAds.length > 0 && (
          <>
            <h2 className="section-title">⭐ {t.featuredAds}</h2>
            <div className="grid-3" style={{ marginBottom: 48 }}>
              {featuredAds.map(ad => <AdCard key={ad.id} ad={ad} t={t} lang={lang} navigateTo={navigateTo} />)}
            </div>
          </>
        )}

        {/* Latest Ads */}
        <h2 className="section-title">{t.latestAds}</h2>
        <div className="grid-4">
          {latestAds.map(ad => <AdCard key={ad.id} ad={ad} t={t} lang={lang} navigateTo={navigateTo} />)}
        </div>
        <div style={{ textAlign: "center", marginTop: 32 }}>
          <button className="btn-outline" onClick={() => navigateTo("search")}>{lang === "ar" ? "عرض جميع الإعلانات" : "Voir toutes les annonces"} →</button>
        </div>
      </div>
    </div>
  );
}

// ─── AD CARD ──────────────────────────────────────────────
function AdCard({ ad, t, lang, navigateTo, compact }) {
  const title = lang === "ar" ? ad.title : (ad.titleFr || ad.title);
  return (
    <div className={`card ${ad.verified ? "verified-card" : ""}`} onClick={() => navigateTo("listing", ad)} style={{ cursor: "pointer", padding: compact ? 12 : 0 }}>
      {!compact && (
        <div style={{ background: "#111", height: 160, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 64, position: "relative" }}>
          {ad.image || "📦"}
          <div style={{ position: "absolute", top: 10, [t.dir === "rtl" ? "right" : "left"]: 10, display: "flex", gap: 6, flexWrap: "wrap" }}>
            {ad.featured && <span className="featured-badge">⭐ {lang === "ar" ? "مميز" : "Vedette"}</span>}
            {ad.verified && <span className="verified-badge gold-shimmer">✓</span>}
          </div>
        </div>
      )}
      <div style={{ padding: compact ? 0 : "14px" }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: "#fff", marginBottom: 6, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{title}</div>
        <div className="price-tag" style={{ fontSize: 18 }}>{ad.price.toLocaleString()} {ad.currency || "MRU"}</div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8 }}>
          <span style={{ fontSize: 11, color: "#555" }}>📍 {t[ad.city] || ad.city}</span>
          <span style={{ fontSize: 11, color: "#444" }}>👁 {ad.views}</span>
        </div>
      </div>
    </div>
  );
}

// ─── SEARCH PAGE ──────────────────────────────────────────
function SearchPage({ t, lang, ads, navigateTo, searchQuery, setSearchQuery, searchFilters, setSearchFilters, cities, categories }) {
  return (
    <div style={{ display: "flex", maxWidth: 1200, margin: "0 auto", padding: 24, gap: 24 }}>
      {/* Filters Sidebar */}
      <div style={{ width: 240, flexShrink: 0 }}>
        <div className="card" style={{ padding: 20, position: "sticky", top: 80 }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 16, color: "#2ecc71" }}>🔍 {lang === "ar" ? "تصفية" : "Filtres"}</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div>
              <label style={{ fontSize: 12, color: "#888", display: "block", marginBottom: 6 }}>{t.filterCity}</label>
              <select className="select-field" value={searchFilters.city} onChange={e => setSearchFilters(f => ({ ...f, city: e.target.value }))}>
                <option value="">{t.selectCity}</option>
                {cities.map(c => <option key={c} value={c}>{t[c]}</option>)}
              </select>
            </div>
            <div>
              <label style={{ fontSize: 12, color: "#888", display: "block", marginBottom: 6 }}>{t.category}</label>
              <select className="select-field" value={searchFilters.category} onChange={e => setSearchFilters(f => ({ ...f, category: e.target.value }))}>
                <option value="">{lang === "ar" ? "الكل" : "Tout"}</option>
                {categories.map(c => <option key={c} value={c}>{t[c]}</option>)}
              </select>
            </div>
            <div>
              <label style={{ fontSize: 12, color: "#888", display: "block", marginBottom: 6 }}>{t.filterCondition}</label>
              <select className="select-field" value={searchFilters.condition} onChange={e => setSearchFilters(f => ({ ...f, condition: e.target.value }))}>
                <option value="">{lang === "ar" ? "الكل" : "Tout"}</option>
                <option value="new">{t.new}</option>
                <option value="used">{t.used}</option>
              </select>
            </div>
            <div>
              <label style={{ fontSize: 12, color: "#888", display: "block", marginBottom: 6 }}>{lang === "ar" ? "السعر من" : "Prix min"} (MRU)</label>
              <input className="input-field" type="number" placeholder="0" value={searchFilters.minPrice} onChange={e => setSearchFilters(f => ({ ...f, minPrice: e.target.value }))} />
            </div>
            <div>
              <label style={{ fontSize: 12, color: "#888", display: "block", marginBottom: 6 }}>{lang === "ar" ? "إلى" : "Prix max"} (MRU)</label>
              <input className="input-field" type="number" placeholder="999999" value={searchFilters.maxPrice} onChange={e => setSearchFilters(f => ({ ...f, maxPrice: e.target.value }))} />
            </div>
            <button className="btn-danger btn-sm" onClick={() => setSearchFilters({ city: "", category: "", condition: "", minPrice: "", maxPrice: "", sort: "latest" })}>{lang === "ar" ? "مسح الفلاتر" : "Effacer"}</button>
          </div>
        </div>
      </div>

      {/* Results */}
      <div style={{ flex: 1 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20, flexWrap: "wrap", gap: 12 }}>
          <div>
            <input className="input-field" style={{ width: 280 }} placeholder={t.search} value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            {["latest", "cheapest", "featured"].map(s => (
              <button key={s} onClick={() => setSearchFilters(f => ({ ...f, sort: s }))} style={{ padding: "8px 14px", borderRadius: 8, border: "none", cursor: "pointer", fontWeight: 600, fontSize: 12, background: searchFilters.sort === s ? "#1a7a4a" : "#1a1a1a", color: searchFilters.sort === s ? "#fff" : "#888" }}>
                {t[`sort${s.charAt(0).toUpperCase() + s.slice(1)}`]}
              </button>
            ))}
          </div>
        </div>
        <div style={{ fontSize: 13, color: "#555", marginBottom: 16 }}>{ads.length} {lang === "ar" ? "نتيجة" : "résultats"}</div>
        {ads.length === 0 ? (
          <div style={{ textAlign: "center", padding: 80, color: "#555" }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
            <div style={{ fontSize: 18, fontWeight: 600 }}>{t.noResults}</div>
          </div>
        ) : (
          <div className="grid-3">
            {ads.map(ad => <AdCard key={ad.id} ad={ad} t={t} lang={lang} navigateTo={navigateTo} />)}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── LISTING PAGE ─────────────────────────────────────────
function ListingPage({ t, lang, ad, navigateTo, ads }) {
  const [aiQuestion, setAiQuestion] = useState("");
  const [aiAnswer, setAiAnswer] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const title = lang === "ar" ? ad.title : (ad.titleFr || ad.title);
  const desc = lang === "ar" ? ad.desc : (ad.descFr || ad.desc);
  const seller = lang === "ar" ? ad.seller : (ad.sellerFr || ad.seller);
  const similar = ads.filter(a => a.category === ad.category && a.id !== ad.id).slice(0, 3);

  const askAI = async () => {
    if (!aiQuestion.trim()) return;
    setAiLoading(true);
    try {
      const res = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=" + GEMINI_API_KEY, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: `أنت مساعد مبيعات للإعلان التالي:\nالعنوان: ${ad.title}\nالوصف: ${ad.desc}\nالسعر: ${ad.price} MRU\nالمدينة: ${ad.city}\n\nأجب على هذا السؤال بإيجاز:\n${aiQuestion}` }] }]
        })
      });
      const data = await res.json();
      setAiAnswer(data.candidates?.[0]?.content?.parts?.[0]?.text || "لا توجد إجابة");
    } catch {
      setAiAnswer(lang === "ar" ? "حدث خطأ" : "Erreur");
    }
    setAiLoading(false);
  };

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "32px 24px" }}>
      <button onClick={() => navigateTo("search")} style={{ background: "none", border: "none", color: "#888", cursor: "pointer", marginBottom: 20, fontSize: 14 }}>← {lang === "ar" ? "العودة" : "Retour"}</button>
      <div className={`card ${ad.verified ? "verified-card" : ""}`} style={{ padding: 0, overflow: "hidden" }}>
        {/* Image */}
        <div style={{ background: "#111", height: 280, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 100, position: "relative" }}>
          {ad.image || "📦"}
          {ad.featured && <span className="featured-badge" style={{ position: "absolute", top: 16, [t.dir === "rtl" ? "right" : "left"]: 16 }}>⭐ {lang === "ar" ? "مميز" : "Vedette"}</span>}
          {ad.verified && <span style={{ position: "absolute", top: 16, [t.dir === "rtl" ? "left" : "right"]: 16 }}><span className="verified-badge gold-shimmer">✓ {t.verified}</span></span>}
        </div>

        <div style={{ padding: 32 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 16 }}>
            <div>
              <h1 style={{ fontSize: 26, fontWeight: 900, marginBottom: 8 }}>{title}</h1>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <span className="tag">📍 {t[ad.city] || ad.city}</span>
                <span className="tag">{ad.condition === "new" ? t.new : t.used}</span>
                <span className="tag">👁 {ad.views} {t.views}</span>
                <span className="tag">📅 {ad.date}</span>
              </div>
            </div>
            <div className="price-tag" style={{ fontSize: 32 }}>{ad.price.toLocaleString()} {ad.currency || "MRU"}</div>
          </div>

          <hr className="divider" />
          <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12 }}>{lang === "ar" ? "الوصف" : "Description"}</h3>
          <p style={{ color: "#aaa", lineHeight: 1.8, fontSize: 14 }}>{desc}</p>

          <hr className="divider" />
          {/* Seller Info */}
          <div style={{ background: "#111", borderRadius: 12, padding: 20, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
            <div>
              <div style={{ fontSize: 13, color: "#555", marginBottom: 4 }}>{lang === "ar" ? "البائع" : "Vendeur"}</div>
              <div style={{ fontWeight: 700, fontSize: 16 }}>{seller}</div>
              {ad.verified && <div style={{ marginTop: 6 }}><span className="verified-badge gold-shimmer">{t.verifiedBadge}</span></div>}
            </div>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <button className="btn-primary" onClick={() => window.open(`https://wa.me/222${ad.phone}`, "_blank")}>💬 {t.contact}</button>
              <button className="btn-outline" onClick={() => window.open(`tel:${ad.phone}`)}>📞 {t.call}</button>
            </div>
          </div>

          {/* AI Assistant - Premium only */}
          <hr className="divider" />
          {ad.plan === "premium" ? (
            <div style={{ background: "linear-gradient(145deg,#0f1f0a,#121f0c)", border: "1px solid #1a7a4a33", borderRadius: 16, padding: 24 }}>
              <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 4, color: "#2ecc71" }}>🤖 {t.aiAssistant}</h3>
              <p style={{ fontSize: 12, color: "#555", marginBottom: 16 }}>{lang === "ar" ? "اسأل عن هذا المنتج" : "Posez une question sur ce produit"}</p>
              <div style={{ display: "flex", gap: 10 }}>
                <input className="input-field" placeholder={t.aiPlaceholder} value={aiQuestion} onChange={e => setAiQuestion(e.target.value)} onKeyDown={e => e.key === "Enter" && askAI()} style={{ flex: 1 }} />
                <button className="btn-primary" onClick={askAI} disabled={aiLoading}>{aiLoading ? "..." : t.aiSend}</button>
              </div>
              {aiAnswer && <div style={{ marginTop: 16, background: "#111", borderRadius: 10, padding: 16, fontSize: 14, color: "#ccc", lineHeight: 1.7 }}>{aiAnswer}</div>}
            </div>
          ) : (
            <div style={{ background: "#111", borderRadius: 12, padding: 20, textAlign: "center", border: "1px dashed #222" }}>
              <div style={{ fontSize: 24, marginBottom: 8 }}>🤖</div>
              <div style={{ color: "#555", fontSize: 13 }}>{t.aiPremiumOnly}</div>
            </div>
          )}

          <hr className="divider" />
          <button onClick={() => alert(lang === "ar" ? "تم الإبلاغ عن الإعلان" : "Annonce signalée")} style={{ background: "none", border: "none", color: "#c0392b", cursor: "pointer", fontSize: 13 }}>🚨 {t.report}</button>
        </div>
      </div>

      {/* Similar Ads */}
      {similar.length > 0 && (
        <div style={{ marginTop: 40 }}>
          <h2 className="section-title">{t.similarAds}</h2>
          <div className="grid-3">
            {similar.map(ad => <AdCard key={ad.id} ad={ad} t={t} lang={lang} navigateTo={navigateTo} />)}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── LOGIN PAGE ───────────────────────────────────────────
function LoginPage({ t, lang, navigateTo, onLogin }) {
  const [phone, setPhone] = useState("");
  const [pass, setPass] = useState("");
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "calc(100vh - 64px)", padding: 24 }}>
      <div className="card" style={{ width: "100%", maxWidth: 420, padding: 40 }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ fontSize: 40, marginBottom: 8 }}>🔐</div>
          <h2 style={{ fontSize: 24, fontWeight: 800 }}>{t.login}</h2>
          <p style={{ color: "#555", fontSize: 13, marginTop: 8 }}>مرصتك — سوقك في لبنتك</p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div>
            <label style={{ fontSize: 12, color: "#888", display: "block", marginBottom: 6 }}>{t.phone}</label>
            <input className="input-field" placeholder="2201XXXXXX" value={phone} onChange={e => setPhone(e.target.value)} />
          </div>
          <div>
            <label style={{ fontSize: 12, color: "#888", display: "block", marginBottom: 6 }}>{t.password}</label>
            <input className="input-field" type="password" placeholder="••••••" value={pass} onChange={e => setPass(e.target.value)} onKeyDown={e => e.key === "Enter" && onLogin(phone, pass)} />
          </div>
          <button className="btn-primary" onClick={() => onLogin(phone, pass)} style={{ width: "100%", padding: 14, marginTop: 8 }}>{t.login}</button>
          <div style={{ textAlign: "center", fontSize: 13, color: "#555" }}>
            <span onClick={() => navigateTo("register")} style={{ color: "#1a7a4a", cursor: "pointer", fontWeight: 600 }}>{t.noAccount} {t.register}</span>
          </div>
          <div style={{ textAlign: "center", fontSize: 11, color: "#444" }}>
            <span style={{ cursor: "pointer" }}>{t.forgotPass}</span>
          </div>
          <div style={{ background: "#111", borderRadius: 10, padding: 12, fontSize: 11, color: "#555", textAlign: "center" }}>
            {lang === "ar" ? "للتجربة: أدخل رقم 48877092 (أدمن)" : "Test: entrez 48877092 (admin)"}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── REGISTER PAGE ────────────────────────────────────────
function RegisterPage({ t, lang, navigateTo, onRegister }) {
  const [form, setForm] = useState({ name: "", phone: "", pass: "", type: "individual" });
  const update = (k, v) => setForm(f => ({ ...f, [k]: v }));
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "calc(100vh - 64px)", padding: 24 }}>
      <div className="card" style={{ width: "100%", maxWidth: 440, padding: 40 }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ fontSize: 40, marginBottom: 8 }}>✨</div>
          <h2 style={{ fontSize: 24, fontWeight: 800 }}>{t.register}</h2>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {[{ k: "name", l: t.name, p: lang === "ar" ? "محمد ولد..." : "Prénom Nom" }, { k: "phone", l: t.phone, p: "2201XXXXXX" }].map(f => (
            <div key={f.k}>
              <label style={{ fontSize: 12, color: "#888", display: "block", marginBottom: 6 }}>{f.l}</label>
              <input className="input-field" placeholder={f.p} value={form[f.k]} onChange={e => update(f.k, e.target.value)} />
            </div>
          ))}
          <div>
            <label style={{ fontSize: 12, color: "#888", display: "block", marginBottom: 6 }}>{t.password}</label>
            <input className="input-field" type="password" placeholder="••••••" value={form.pass} onChange={e => update("pass", e.target.value)} />
          </div>
          <div>
            <label style={{ fontSize: 12, color: "#888", display: "block", marginBottom: 6 }}>{t.accountType}</label>
            <div style={{ display: "flex", gap: 12 }}>
              {["individual", "business"].map(type => (
                <button key={type} onClick={() => update("type", type)} style={{ flex: 1, padding: 12, borderRadius: 10, border: `2px solid ${form.type === type ? "#1a7a4a" : "#222"}`, background: form.type === type ? "#1a7a4a22" : "transparent", color: form.type === type ? "#2ecc71" : "#888", cursor: "pointer", fontWeight: 600, fontSize: 13 }}>
                  {type === "individual" ? "👤 " + t.individual : "🏪 " + t.business}
                </button>
              ))}
            </div>
          </div>
          <button className="btn-primary" onClick={() => onRegister(form)} style={{ width: "100%", padding: 14, marginTop: 8 }}>{t.register}</button>
          <div style={{ textAlign: "center", fontSize: 13, color: "#555" }}>
            <span onClick={() => navigateTo("login")} style={{ color: "#1a7a4a", cursor: "pointer", fontWeight: 600 }}>{t.haveAccount} {t.login}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── POST AD PAGE ─────────────────────────────────────────
function PostAdPage({ t, lang, currentUser, navigateTo, onPost, cities, categories, catIcons }) {
  const [form, setForm] = useState({ title: "", titleFr: "", desc: "", descFr: "", price: "", city: "", category: "", condition: "used", image: "📦" });
  const update = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const maxImages = currentUser.plan === "free" ? 10 : 999;
  const emojis = ["🚗", "🏠", "📱", "🛋️", "💼", "📦", "👗", "🔧", "🌾", "💎"];

  return (
    <div style={{ maxWidth: 700, margin: "0 auto", padding: "32px 24px" }}>
      <h1 style={{ fontSize: 28, fontWeight: 900, marginBottom: 8 }}>+ {t.postAd}</h1>
      <p style={{ color: "#555", fontSize: 13, marginBottom: 32 }}>{lang === "ar" ? "أضف إعلانك مجاناً" : "Ajoutez votre annonce gratuitement"}</p>
      <div className="card" style={{ padding: 32, display: "flex", flexDirection: "column", gap: 20 }}>
        <div>
          <label style={{ fontSize: 12, color: "#888", display: "block", marginBottom: 6 }}>{t.category}</label>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
            {categories.map(cat => (
              <button key={cat} onClick={() => update("category", cat)} style={{ padding: 10, borderRadius: 10, border: `2px solid ${form.category === cat ? "#1a7a4a" : "#222"}`, background: form.category === cat ? "#1a7a4a22" : "transparent", color: form.category === cat ? "#2ecc71" : "#888", cursor: "pointer", fontSize: 12, fontWeight: 600 }}>
                {catIcons[cat]} {t[cat]}
              </button>
            ))}
          </div>
        </div>

        <div className="grid-2">
          <div>
            <label style={{ fontSize: 12, color: "#888", display: "block", marginBottom: 6 }}>{t.title} (عربي)</label>
            <input className="input-field" placeholder="..." value={form.title} onChange={e => update("title", e.target.value)} />
          </div>
          <div>
            <label style={{ fontSize: 12, color: "#888", display: "block", marginBottom: 6 }}>{t.title} (FR)</label>
            <input className="input-field" placeholder="..." value={form.titleFr} onChange={e => update("titleFr", e.target.value)} />
          </div>
        </div>

        <div>
          <label style={{ fontSize: 12, color: "#888", display: "block", marginBottom: 6 }}>{t.description} (عربي)</label>
          <textarea className="input-field" rows={3} placeholder="..." value={form.desc} onChange={e => update("desc", e.target.value)} style={{ resize: "vertical" }} />
        </div>
        <div>
          <label style={{ fontSize: 12, color: "#888", display: "block", marginBottom: 6 }}>{t.description} (FR)</label>
          <textarea className="input-field" rows={3} placeholder="..." value={form.descFr} onChange={e => update("descFr", e.target.value)} style={{ resize: "vertical" }} />
        </div>

        <div className="grid-2">
          <div>
            <label style={{ fontSize: 12, color: "#888", display: "block", marginBottom: 6 }}>{t.price} (MRU)</label>
            <input className="input-field" type="number" placeholder="0" value={form.price} onChange={e => update("price", e.target.value)} />
          </div>
          <div>
            <label style={{ fontSize: 12, color: "#888", display: "block", marginBottom: 6 }}>{t.city}</label>
            <select className="select-field" value={form.city} onChange={e => update("city", e.target.value)}>
              <option value="">{t.selectCity}</option>
              {cities.map(c => <option key={c} value={c}>{t[c]}</option>)}
            </select>
          </div>
        </div>

        <div>
          <label style={{ fontSize: 12, color: "#888", display: "block", marginBottom: 6 }}>{t.filterCondition}</label>
          <div style={{ display: "flex", gap: 12 }}>
            {["new", "used"].map(cond => (
              <button key={cond} onClick={() => update("condition", cond)} style={{ flex: 1, padding: 10, borderRadius: 10, border: `2px solid ${form.condition === cond ? "#1a7a4a" : "#222"}`, background: form.condition === cond ? "#1a7a4a22" : "transparent", color: form.condition === cond ? "#2ecc71" : "#888", cursor: "pointer", fontWeight: 600, fontSize: 13 }}>
                {t[cond]}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label style={{ fontSize: 12, color: "#888", display: "block", marginBottom: 6 }}>{t.images} (اختر أيقونة)</label>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {emojis.map(e => (
              <button key={e} onClick={() => update("image", e)} style={{ width: 44, height: 44, borderRadius: 10, border: `2px solid ${form.image === e ? "#1a7a4a" : "#222"}`, background: form.image === e ? "#1a7a4a22" : "#111", fontSize: 22, cursor: "pointer" }}>{e}</button>
            ))}
          </div>
        </div>

        {currentUser.plan === "free" && (
          <div style={{ background: "#1a7a4a11", border: "1px solid #1a7a4a33", borderRadius: 10, padding: 14, fontSize: 12, color: "#888" }}>
            📸 {lang === "ar" ? `يمكنك رفع حتى ${maxImages} صور في الخطة المجانية` : `Vous pouvez télécharger jusqu'à ${maxImages} images avec le plan gratuit`}
          </div>
        )}

        <div style={{ display: "flex", gap: 12, justifyContent: "flex-end", marginTop: 8 }}>
          <button className="btn-outline" onClick={() => navigateTo("dashboard")}>{lang === "ar" ? "إلغاء" : "Annuler"}</button>
          <button className="btn-primary" onClick={() => form.title && form.price && form.city && form.category ? onPost({ ...form, price: Number(form.price) }) : null} style={{ padding: "12px 32px" }}>{t.submit} 🚀</button>
        </div>

        <div style={{ background: "#111", borderRadius: 12, padding: 16, border: "1px solid #1a7a4a33", textAlign: "center" }}>
          <div style={{ fontSize: 13, color: "#2ecc71", fontWeight: 700, marginBottom: 6 }}>⭐ {t.boost}</div>
          <div style={{ fontSize: 12, color: "#888", marginBottom: 12 }}>{lang === "ar" ? "ميّز إعلانك ليظهر في الصدارة — " : "Mettez votre annonce en avant — "}{t.boostPrice}</div>
          <div style={{ fontSize: 12, color: "#555" }}>💬 {t.paycontact}: <strong style={{ color: "#2ecc71" }}>{t.adminPhone}</strong></div>
        </div>
      </div>
    </div>
  );
}

// ─── PRICING PAGE ─────────────────────────────────────────
function PricingPage({ t, lang, navigateTo, currentUser }) {
  const plans = [
    { key: "free", name: t.free, price: "0 MRU", color: "#888", features: lang === "ar" ? ["3 إعلانات نشطة", "لا إعلانات مميزة", "بدون توثيق"] : ["3 annonces actives", "Pas de mise en avant", "Pas de vérification"] },
    { key: "trader", name: t.trader, price: "800MRU" + t.perMonth, color: "#1a7a4a", popular: true, features: lang === "ar" ? ["إعلانات غير محدودة", "3 إعلانات مميزة/شهر", "توثيق الحساب ✓", "صفحة متجر خاصة"] : ["Annonces illimitées", "3 mises en avant/mois", "Vérification ✓", "Page boutique"] },
    { key: "premium", name: t.premium, price: "2000MRU" + t.perMonth, color: "#d4af37", gold: true, features: lang === "ar" ? ["إعلانات غير محدودة", "إعلانات مميزة غير محدودة", "توثيق الحساب ✓", "صفحة متجر خاصة", "ظهور في الرئيسية", "مساعد ذكاء اصطناعي 🤖"] : ["Annonces illimitées", "Mises en avant illimitées", "Vérification ✓", "Page boutique", "Présence page d'accueil", "Assistant IA 🤖"] },
  ];

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "48px 24px" }}>
      <div style={{ textAlign: "center", marginBottom: 48 }}>
        <h1 style={{ fontSize: 36, fontWeight: 900, marginBottom: 12 }}>{t.pricing}</h1>
        <p style={{ color: "#555" }}>{lang === "ar" ? "اختر الباقة المناسبة لك" : "Choisissez le forfait qui vous convient"}</p>
      </div>

      <div className="grid-3" style={{ marginBottom: 40 }}>
        {plans.map(plan => (
          <div key={plan.key} style={{ background: plan.gold ? "linear-gradient(145deg,#1a1a08,#1f1f0d)" : "linear-gradient(145deg,#151515,#1a1a1a)", border: `2px solid ${plan.color}33`, borderRadius: 20, padding: 28, position: "relative", overflow: "hidden" }}>
            {plan.popular && <div style={{ position: "absolute", top: 0, [t.dir === "rtl" ? "left" : "right"]: 0, background: "#1a7a4a", color: "#fff", fontSize: 10, fontWeight: 700, padding: "4px 12px", borderRadius: "0 0 0 12px" }}>{lang === "ar" ? "الأشهر" : "Populaire"}</div>}
            <div style={{ fontSize: 13, color: plan.color, fontWeight: 700, marginBottom: 8, textTransform: "uppercase", letterSpacing: 1 }}>{plan.name}</div>
            <div style={{ fontSize: 28, fontWeight: 900, color: "#fff", marginBottom: 24 }}>{plan.price}</div>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 10, marginBottom: 28 }}>
              {plan.features.map((f, i) => <li key={i} style={{ fontSize: 13, color: "#ccc", display: "flex", alignItems: "center", gap: 8 }}><span style={{ color: plan.color }}>✓</span>{f}</li>)}
            </ul>
            {plan.key !== "free" ? (
              <button onClick={() => window.open(`https://wa.me/222${t.adminPhone}?text=${encodeURIComponent((lang === "ar" ? "أريد الاشتراك في باقة " : "Je veux souscrire au forfait ") + plan.name)}`, "_blank")} className={plan.gold ? "btn-gold" : "btn-primary"} style={{ width: "100%" }}>
                💬 {t.chooseplan}
              </button>
            ) : (
              <button className="btn-outline" onClick={() => navigateTo("register")} style={{ width: "100%" }}>{t.chooseplan}</button>
            )}
          </div>
        ))}
      </div>

      <div className="card" style={{ padding: 24, textAlign: "center", background: "linear-gradient(145deg,#0f1a0f,#121f12)" }}>
        <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8, color: "#2ecc71" }}>⭐ {lang === "ar" ? "إعلان مميز مفرد" : "Mise en avant unique"}</h3>
        <p style={{ color: "#888", fontSize: 14, marginBottom: 16 }}>{lang === "ar" ? "ميّز إعلاناً واحداً بدون اشتراك شهري — 100MRU فقط" : "Mettez une annonce en avant sans abonnement — seulement 100MRU"}</p>
        <div style={{ fontSize: 13, color: "#555" }}>💬 {t.contactWhatsapp}: <strong style={{ color: "#2ecc71" }}>{t.adminPhone}</strong></div>
      </div>
    </div>
  );
}

// ─── DASHBOARD PAGE ───────────────────────────────────────
function DashboardPage({ t, lang, currentUser, userAds, navigateTo, onBoost, onDelete, onLogout }) {
  const [activeTab, setActiveTab] = useState("ads");

  const planColors = { free: "#888", trader: "#1a7a4a", premium: "#d4af37" };
  const planColor = planColors[currentUser.plan] || "#888";

  return (
    <div style={{ display: "flex", minHeight: "calc(100vh - 64px)" }}>
      {/* Sidebar */}
      <div className="sidebar">
        <div style={{ padding: "0 24px 24px", borderBottom: "1px solid #1a1a1a", marginBottom: 16 }}>
          <div style={{ fontSize: 16, fontWeight: 700 }}>{currentUser.name}</div>
          <div style={{ display: "flex", gap: 6, alignItems: "center", marginTop: 6, flexWrap: "wrap" }}>
            <span style={{ fontSize: 11, color: planColor, fontWeight: 700, textTransform: "uppercase" }}>{currentUser.plan}</span>
            {currentUser.verified && <span className="verified-badge" style={{ fontSize: 9 }}>✓ {t.verified}</span>}
          </div>
        </div>
        {[{ id: "ads", icon: "📋", label: t.myads }, { id: "store", icon: "🏪", label: t.manageStore, hide: currentUser.plan === "free" }, { id: "verify", icon: "✅", label: t.verifyAccount, hide: currentUser.verified }].filter(i => !i.hide).map(item => (
          <div key={item.id} className={`sidebar-link ${activeTab === item.id ? "active" : ""}`} onClick={() => setActiveTab(item.id)}>
            <span>{item.icon}</span><span>{item.label}</span>
          </div>
        ))}
        <div style={{ padding: "16px 24px", marginTop: "auto" }}>
          <button onClick={onLogout} style={{ background: "none", border: "1px solid #2a2a2a", color: "#888", padding: "10px 16px", borderRadius: 8, cursor: "pointer", width: "100%", fontSize: 13 }}>🚪 {t.logout}</button>
        </div>
      </div>

      {/* Content */}
      <div style={{ flex: 1, padding: 32, overflow: "auto" }}>
        {activeTab === "ads" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
              <h2 style={{ fontSize: 22, fontWeight: 800 }}>{t.myads}</h2>
              <button className="btn-primary" onClick={() => navigateTo("post")}>+ {t.addListing}</button>
            </div>

            {/* Stats */}
            <div className="grid-4" style={{ marginBottom: 32 }}>
              {[{ icon: "📋", v: userAds.length, l: lang === "ar" ? "إعلاناتي" : "Mes annonces" }, { icon: "👁", v: userAds.reduce((s, a) => s + a.views, 0), l: t.views }, { icon: "⭐", v: userAds.filter(a => a.featured).length, l: lang === "ar" ? "مميزة" : "Vedettes" }, { icon: "📅", v: currentUser.plan === "free" ? "∞" : "30d", l: lang === "ar" ? "متبقي" : "Restant" }].map((s, i) => (
                <div key={i} className="stat-card">
                  <div style={{ fontSize: 24, marginBottom: 8 }}>{s.icon}</div>
                  <div style={{ fontSize: 28, fontWeight: 900, color: "#2ecc71" }}>{s.v}</div>
                  <div style={{ fontSize: 12, color: "#555" }}>{s.l}</div>
                </div>
              ))}
            </div>

            {userAds.length === 0 ? (
              <div style={{ textAlign: "center", padding: 60, color: "#555" }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>📭</div>
                <div style={{ fontSize: 18, fontWeight: 600 }}>{lang === "ar" ? "لا توجد إعلانات بعد" : "Aucune annonce encore"}</div>
                <button className="btn-primary" style={{ marginTop: 20 }} onClick={() => navigateTo("post")}>+ {t.addListing}</button>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {userAds.map(ad => (
                  <div key={ad.id} className="card" style={{ padding: 16, display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
                    <div style={{ fontSize: 36 }}>{ad.image || "📦"}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 700 }}>{lang === "ar" ? ad.title : (ad.titleFr || ad.title)}</div>
                      <div style={{ display: "flex", gap: 8, marginTop: 4 }}>
                        <span className="tag">{ad.price.toLocaleString()} MRU</span>
                        <span className="tag">👁 {ad.views}</span>
                        {ad.featured && <span className="featured-badge">⭐</span>}
                      </div>
                    </div>
                    <div style={{ display: "flex", gap: 8 }}>
                      {!ad.featured && <button className="btn-primary btn-sm" onClick={() => onBoost(ad.id)}>⭐ {t.boostAd}</button>}
                      <button className="btn-danger btn-sm" onClick={() => onDelete(ad.id)}>{t.deleteAdBtn}</button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {currentUser.plan !== "premium" && (
              <div style={{ marginTop: 32, background: "linear-gradient(145deg,#1a1a08,#1f1f0d)", border: "1px solid #d4af3333", borderRadius: 16, padding: 24, textAlign: "center" }}>
                <div className="gold-shimmer" style={{ fontSize: 20, fontWeight: 900, marginBottom: 8 }}>✨ {lang === "ar" ? "ترقّ إلى بريميوم" : "Passez au Premium"}</div>
                <p style={{ color: "#888", fontSize: 13, marginBottom: 16 }}>{lang === "ar" ? "احصل على المساعد الذكي وإعلانات مميزة غير محدودة" : "Obtenez l'IA et des mises en avant illimitées"}</p>
                <button className="btn-gold" onClick={() => navigateTo("pricing")}>{lang === "ar" ? "اشترك الآن" : "S'abonner"}</button>
              </div>
            )}
          </div>
        )}

        {activeTab === "store" && (
          <div>
            <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 24 }}>{t.manageStore}</h2>
            <div className={currentUser.verified ? "gold-store" : "card"} style={{ padding: 32, marginBottom: 24 }}>
              {currentUser.verified && <div style={{ position: "absolute", top: 20, [t.dir === "rtl" ? "right" : "left"]: 20 }}><span className="verified-badge gold-shimmer">✓ {t.verifiedBadge}</span></div>}
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <div>
                  <label style={{ fontSize: 12, color: "#888", display: "block", marginBottom: 6 }}>{t.storeLogo}</label>
                  <div style={{ width: 80, height: 80, background: "#111", border: "2px dashed #333", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32, cursor: "pointer" }}>🏪</div>
                </div>
                <div>
                  <label style={{ fontSize: 12, color: "#888", display: "block", marginBottom: 6 }}>{t.storeDesc}</label>
                  <textarea className="input-field" rows={3} placeholder={lang === "ar" ? "صف متجرك..." : "Décrivez votre boutique..."} />
                </div>
                <button className="btn-primary" style={{ width: "fit-content" }}>{t.saveStore}</button>
              </div>
            </div>
          </div>
        )}

        {activeTab === "verify" && (
          <VerifyPage t={t} lang={lang} currentUser={currentUser} navigateTo={navigateTo} showNotification={() => {}} inline />
        )}
      </div>
    </div>
  );
}

// ─── VERIFY PAGE ──────────────────────────────────────────
function VerifyPage({ t, lang, currentUser, navigateTo, showNotification, inline }) {
  const [submitted, setSubmitted] = useState(false);
  return (
    <div style={inline ? {} : { maxWidth: 600, margin: "0 auto", padding: "32px 24px" }}>
      <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 24 }}>✅ {t.verifyAccount}</h2>
      {currentUser.verified ? (
        <div className="gold-store" style={{ padding: 32, textAlign: "center" }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>🌟</div>
          <div className="gold-shimmer" style={{ fontSize: 20, fontWeight: 900 }}>{t.verifiedBadge}</div>
          <p style={{ color: "#888", fontSize: 13, marginTop: 12 }}>{lang === "ar" ? "حسابك موثق ويتمتع بجميع المزايا الذهبية" : "Votre compte est vérifié avec tous les avantages dorés"}</p>
        </div>
      ) : submitted ? (
        <div className="card" style={{ padding: 32, textAlign: "center" }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>⏳</div>
          <div style={{ fontWeight: 700, fontSize: 18 }}>{t.pendingVerify}</div>
          <p style={{ color: "#555", fontSize: 13, marginTop: 12 }}>{lang === "ar" ? "سيتم المراجعة خلال 24-48 ساعة" : "Révision sous 24-48h"}</p>
        </div>
      ) : (
        <div className="card" style={{ padding: 32, display: "flex", flexDirection: "column", gap: 18 }}>
          <p style={{ color: "#888", fontSize: 13 }}>{lang === "ar" ? "وثّق حسابك للحصول على علامة ✓ ذهبية وزيادة ثقة المشترين" : "Vérifiez pour obtenir le badge ✓ doré et augmenter la confiance"}</p>
          {[{ l: t.uploadId, p: lang === "ar" ? "صورة بطاقة الهوية" : "Photo CNI" }, { l: t.uploadTrade, p: lang === "ar" ? "اختياري" : "Optionnel" }, { l: t.shopAddress, p: lang === "ar" ? "عنوان المحل أو النشاط" : "Adresse" }].map((f, i) => (
            <div key={i}>
              <label style={{ fontSize: 12, color: "#888", display: "block", marginBottom: 6 }}>{f.l}</label>
              <input className="input-field" placeholder={f.p} />
            </div>
          ))}
          <button className="btn-gold" style={{ marginTop: 8 }} onClick={() => setSubmitted(true)}>{t.requestVerify}</button>
          <div style={{ background: "#111", borderRadius: 10, padding: 12, fontSize: 12, color: "#555" }}>
            💬 {lang === "ar" ? "للتواصل المباشر" : "Contact direct"}: <strong style={{ color: "#2ecc71" }}>{t.adminPhone}</strong>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── ADMIN PAGE ───────────────────────────────────────────
function AdminPage({ t, lang, ads, users, onDelete, onVerify }) {
  const [tab, setTab] = useState("overview");
  const totalViews = ads.reduce((s, a) => s + a.views, 0);

  return (
    <div style={{ maxWidth: 1200, margin: "0 auto", padding: "32px 24px" }}>
      <h1 style={{ fontSize: 28, fontWeight: 900, marginBottom: 8, color: "#d4af37" }}>⚙️ {t.admin}</h1>
      <div style={{ display: "flex", gap: 0, borderBottom: "1px solid #222", marginBottom: 32 }}>
        {["overview", "ads", "users", "verify"].map(tb => (
          <div key={tb} className={`tab ${tab === tb ? "active" : ""}`} onClick={() => setTab(tb)}>
            {{ overview: "📊 " + (lang === "ar" ? "نظرة عامة" : "Vue d'ensemble"), ads: "📋 " + t.allAds, users: "👥 " + t.users, verify: "✅ " + (lang === "ar" ? "طلبات التوثيق" : "Vérifications") }[tb]}
          </div>
        ))}
      </div>

      {tab === "overview" && (
        <div>
          <div className="grid-4" style={{ marginBottom: 32 }}>
            {[{ icon: "📋", v: ads.length, l: t.totalAds, c: "#2ecc71" }, { icon: "👥", v: users.length, l: t.totalUsers, c: "#3498db" }, { icon: "👁", v: totalViews, l: lang === "ar" ? "إجمالي المشاهدات" : "Total vues", c: "#e67e22" }, { icon: "💰", v: "45,000", l: "MRU / " + t.thisMonth, c: "#d4af37" }].map((s, i) => (
              <div key={i} className="stat-card">
                <div style={{ fontSize: 24 }}>{s.icon}</div>
                <div style={{ fontSize: 28, fontWeight: 900, color: s.c, marginTop: 8 }}>{s.v}</div>
                <div style={{ fontSize: 12, color: "#555", marginTop: 4 }}>{s.l}</div>
              </div>
            ))}
          </div>
          <div className="card" style={{ padding: 24 }}>
            <h3 style={{ marginBottom: 16, fontWeight: 700 }}>{lang === "ar" ? "آخر الإعلانات" : "Dernières annonces"}</h3>
            <table>
              <thead><tr><th>{t.title}</th><th>{t.city}</th><th>{t.price}</th><th>{t.views}</th><th></th></tr></thead>
              <tbody>{ads.slice(0, 5).map(ad => <tr key={ad.id}><td>{lang === "ar" ? ad.title : (ad.titleFr || ad.title)}</td><td>{t[ad.city] || ad.city}</td><td>{ad.price} MRU</td><td>{ad.views}</td><td><button className="btn-danger btn-sm" onClick={() => onDelete(ad.id)}>{t.deleteAd}</button></td></tr>)}</tbody>
            </table>
          </div>
        </div>
      )}

      {tab === "ads" && (
        <div className="card" style={{ padding: 24 }}>
          <table>
            <thead><tr><th>#</th><th>{t.title}</th><th>{lang === "ar" ? "الفئة" : "Catégorie"}</th><th>{t.city}</th><th>{t.price}</th><th>{lang === "ar" ? "مميز" : "Vedette"}</th><th>{lang === "ar" ? "الإجراء" : "Action"}</th></tr></thead>
            <tbody>{ads.map(ad => <tr key={ad.id}><td style={{ color: "#555" }}>{ad.id}</td><td>{lang === "ar" ? ad.title : (ad.titleFr || ad.title)}</td><td>{t[ad.category]}</td><td>{t[ad.city] || ad.city}</td><td>{ad.price} MRU</td><td>{ad.featured ? "⭐" : "-"}</td><td><button className="btn-danger btn-sm" onClick={() => onDelete(ad.id)}>{t.deleteAd}</button></td></tr>)}</tbody>
          </table>
        </div>
      )}

      {tab === "users" && (
        <div className="card" style={{ padding: 24 }}>
          <table>
            <thead><tr><th>{t.name}</th><th>{t.phone}</th><th>{lang === "ar" ? "الباقة" : "Forfait"}</th><th>{lang === "ar" ? "التوثيق" : "Vérif."}</th><th>{lang === "ar" ? "الإعلانات" : "Annonces"}</th></tr></thead>
            <tbody>{users.map(u => <tr key={u.id}><td style={{ fontWeight: 600 }}>{u.name}</td><td style={{ color: "#555", fontSize: 12 }}>{u.phone}</td><td><span style={{ color: u.plan === "premium" ? "#d4af37" : u.plan === "trader" ? "#2ecc71" : "#888", fontWeight: 700, fontSize: 12 }}>{u.plan.toUpperCase()}</span></td><td>{u.verified ? <span className="verified-badge" style={{ fontSize: 10 }}>✓</span> : <span style={{ color: "#555", fontSize: 12 }}>-</span>}</td><td style={{ color: "#888" }}>{u.ads}</td></tr>)}</tbody>
          </table>
        </div>
      )}

      {tab === "verify" && (
        <div>
          <p style={{ color: "#555", fontSize: 13, marginBottom: 20 }}>{lang === "ar" ? "طلبات التوثيق المعلقة" : "Demandes de vérification en attente"}</p>
          {users.filter(u => !u.verified && !u.isAdmin).map(u => (
            <div key={u.id} className="card" style={{ padding: 20, marginBottom: 12, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
              <div>
                <div style={{ fontWeight: 700 }}>{u.name}</div>
                <div style={{ fontSize: 12, color: "#555" }}>{u.phone} — {u.plan}</div>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button className="btn-primary btn-sm" onClick={() => onVerify(u.id)}>{t.approveVerify}</button>
                <button className="btn-danger btn-sm">{t.rejectVerify}</button>
              </div>
            </div>
          ))}
          {users.filter(u => !u.verified && !u.isAdmin).length === 0 && <div style={{ textAlign: "center", padding: 40, color: "#555" }}>✅ {lang === "ar" ? "لا توجد طلبات معلقة" : "Aucune demande en attente"}</div>}
        </div>
      )}
    </div>
  );
}
