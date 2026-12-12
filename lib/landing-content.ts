export type Locale = "tr" | "en";

export type IconName =
  | "growth"
  | "vaccine"
  | "food"
  | "mother"
  | "vault"
  | "voice";

export interface LandingContent {
  lang: Locale;
  appName: string;
  homeHref: string;
  /** Link that switches to the other language (goes through `/?lang=` so the choice is remembered). */
  switchHref: string;
  switchLabel: string;
  switchAria: string;
  themeLabel: string;
  storeHref: string;
  meta: { title: string; description: string };
  hero: {
    title: string;
    lead: string;
    storeButton: string;
    androidNote: string;
    badge: string;
    qrText: string;
    qrAlt: string;
  };
  stages: {
    title: string;
    lead: string;
    pregnancy: { title: string; items: string[] };
    postpartum: { title: string; items: string[] };
  };
  features: {
    title: string;
    items: { icon: IconName; title: string; text: string }[];
  };
  trust: {
    title: string;
    items: { title: string; text: string }[];
    disclaimer: string;
  };
  faq: { title: string; items: { q: string; a: string }[] };
  cta: { title: string; text: string; contact: string };
  footer: { privacy: string; terms: string; kvkk: string; deleteAccount: string };
}

const APP_STORE_ID = "id6824304444";
const SLUG = "my-tiny-baby-baby-tracker";

export const SUPPORT_EMAIL = "support@minicik.app";

export const tr: LandingContent = {
  lang: "tr",
  appName: "Minicik",
  homeHref: "/",
  switchHref: "/?lang=en",
  switchLabel: "English",
  switchAria: "Switch to English",
  themeLabel: "Açık / koyu tema arasında geçiş yap",
  storeHref: `https://apps.apple.com/tr/app/${SLUG}/${APP_STORE_ID}`,
  meta: {
    title: "Minicik – Hamilelik ve bebek takibi",
    description:
      "Hamilelikten çocuğunuzun ilk yıllarına kadar anne ve çocuk sağlığını tek bir yerde takip edin. Gelişim grafikleri, aşı takvimi, ek gıda rehberi ve daha fazlası.",
  },
  hero: {
    title: "Hamilelikten çocuğunuzun ilk yıllarına, tek uygulama.",
    lead: "Minicik, anne ve çocuk sağlığını tek bir yerde takip etmenizi sağlar. Uygulama, içinde bulunduğunuz döneme (gebelik ya da doğum sonrası) göre kendini şekillendirir.",
    storeButton: "App Store'dan indir",
    androidNote: "Android sürümü yakında.",
    badge: "iPhone için",
    qrText: "Bilgisayardan mı bakıyorsunuz? Telefonunuzun kamerasıyla okutun.",
    qrAlt: "App Store sayfasına giden QR kod",
  },
  stages: {
    title: "Dönemine göre şekillenir",
    lead: "İlk açılışta bir seçim yaparsınız: “Gebeyim” ya da “Çocuğum var”. Ana ekran ve tüm akış buna göre hazırlanır.",
    pregnancy: {
      title: "Gebelik",
      items: [
        "Son adet tarihinize göre haftalık gebelik takibi",
        "Haftaya özel bilgilendirme içerikleri",
        "Hastane çantası hazırlık listesi",
        "Doğum sonrasına tek dokunuşla geçiş",
      ],
    },
    postpartum: {
      title: "Doğum sonrası ve çocuk",
      items: [
        "Boy, kilo ve gelişim kayıtları; grafiklerle zaman içindeki değişim",
        "Aşı takvimi ve yaklaşan aşıların takibi",
        "Ek gıdaya geçiş rehberi",
        "Uyku ve emzirme kayıtları",
      ],
    },
  },
  features: {
    title: "Neler var?",
    items: [
      {
        icon: "growth",
        title: "Gelişim grafikleri",
        text: "Boy, kilo ve gelişim kayıtlarını girin, değişimi grafiklerle zaman içinde görün.",
      },
      {
        icon: "vaccine",
        title: "Aşı takvimi",
        text: "Aşıları takip edin, yaklaşan aşıları kaçırmayın.",
      },
      {
        icon: "food",
        title: "Ek gıda rehberi",
        text: "Hazır olma testi, besin rehberi, mevsimsel besinler ve tarifler. Alerjen denemelerinizi de kaydedin.",
      },
      {
        icon: "mother",
        title: "Anne sağlığı",
        text: "Boy, kilo, tansiyon ve kan şekeri için grafikler, günlük ruh hali takibi ve doğum sonrası destek içerikleri.",
      },
      {
        icon: "vault",
        title: "Dijital Sağlık Kasası",
        text: "Tahlil sonuçlarınızı ve raporlarınızı güvenle saklayın.",
      },
      {
        icon: "voice",
        title: "Sesli Günlük ve Acil Kart",
        text: "Anılarınızı sesle kaydedin. Kan grubu ve alerji gibi önemli bilgilere Acil Kart ile hızlıca ulaşın.",
      },
    ],
  },
  trust: {
    title: "Verileriniz sizin",
    items: [
      {
        title: "Reklam takibi yok",
        text: "Reklam takibi yapılmaz.",
      },
      {
        title: "Silmek sizin elinizde",
        text: "Uygulama içinden “Hesabımı Sil” ile hesabınızı ve tüm verilerinizi kalıcı olarak silebilirsiniz.",
      },
      {
        title: "Hesabınıza bağlı",
        text: "Verileriniz hesabınıza bağlıdır. Ayrıntılar için Gizlilik Politikamıza bakabilirsiniz.",
      },
    ],
    disclaimer:
      "Minicik genel bilgilendirme amaçlıdır. Tanı, tedavi veya hekim tavsiyesinin yerini tutmaz. Sağlık durumunuzla ilgili kararlar için mutlaka doktorunuza danışın.",
  },
  faq: {
    title: "Sık sorulanlar",
    items: [
      {
        q: "Birden fazla çocuğum varsa her biri ayrı mı takip ediliyor?",
        a: "Evet. Eklediğiniz her çocuk kendi büyüme, beslenme, uyku ve aşı kayıtlarıyla ayrı ayrı takip edilir; ana ekrandaki profil seçiciden aralarında geçiş yapabilirsiniz.",
      },
      {
        q: "Acil Kart nedir, ne zaman kullanılır?",
        a: "Acil Kart, kan grubunuz, alerjileriniz ve kritik notlarınızı tek bakışta gösteren bir özet karttır. Bir sağlık acil durumunda yanınızdaki birinin veya sağlık ekibinin hızlıca bilgi alabilmesi için tasarlanmıştır.",
      },
      {
        q: "Uygulamayı internet bağlantım olmadan kullanabilir miyim?",
        a: "Kurduğunuz hatırlatıcılar (ilaç, doktor kontrolü) internet olmadan da zamanında bildirim gönderir, çünkü cihazınızda çalışırlar. Takip ve içerik ekranları gibi diğer bölümler veri okumak için internet bağlantısı gerektirir.",
      },
      {
        q: "Hesabımı nasıl silebilirim, verilerime ne olur?",
        a: "Profil ekranından “Hesabımı Sil” seçeneğiyle hesabınızı ve tüm verilerinizi kalıcı olarak silebilirsiniz. Bu işlem geri alınamaz; aynı e-posta ile tekrar kayıt olsanız bile eski verileriniz geri gelmez.",
      },
      {
        q: "Verilerim nerede saklanıyor?",
        a: "Verileriniz Google Cloud / Firebase altyapısında, Avrupa'da bir veri merkezinde saklanır. Daha ayrıntılı bilgi için Gizlilik Politikamıza bakabilirsiniz.",
      },
    ],
  },
  cta: {
    title: "Minicik'i deneyin",
    text: "Sorunuz ya da öneriniz mi var? Bize yazın.",
    contact: SUPPORT_EMAIL,
  },
  footer: {
    privacy: "Gizlilik Politikası",
    terms: "Kullanım Koşulları",
    kvkk: "KVKK Başvuru",
    deleteAccount: "Hesap silme",
  },
};

export const en: LandingContent = {
  lang: "en",
  appName: "My Tiny Baby",
  homeHref: "/en",
  switchHref: "/?lang=tr",
  switchLabel: "Türkçe",
  switchAria: "Türkçeye geç",
  themeLabel: "Switch between light and dark theme",
  storeHref: `https://apps.apple.com/us/app/${SLUG}/${APP_STORE_ID}`,
  meta: {
    title: "My Tiny Baby – Pregnancy and baby tracker",
    description:
      "Track mother and child health in one place, from pregnancy through your child's first years. Growth charts, vaccine calendar, solid-food guide and more.",
  },
  hero: {
    title: "From pregnancy to your child's first years, in one app.",
    lead: "My Tiny Baby lets you track mother and child health in one place. The app shapes itself around the stage you're in: pregnancy or after birth.",
    storeButton: "Download on the App Store",
    androidNote: "Android version coming soon.",
    badge: "For iPhone",
    qrText: "On a computer? Scan with your phone camera.",
    qrAlt: "QR code linking to the App Store page",
  },
  stages: {
    title: "Shaped around your stage",
    lead: "On first launch you choose “I'm pregnant” or “I have a child”. The home screen and the whole flow are set up for that.",
    pregnancy: {
      title: "Pregnancy",
      items: [
        "Weekly pregnancy tracking based on your last period date",
        "Week-by-week information",
        "Hospital bag checklist",
        "Switch to postpartum with one tap",
      ],
    },
    postpartum: {
      title: "After birth and child",
      items: [
        "Height, weight and development records, with charts over time",
        "Vaccine calendar and upcoming vaccine tracking",
        "Guide to starting solid foods",
        "Sleep and breastfeeding logs",
      ],
    },
  },
  features: {
    title: "What's inside",
    items: [
      {
        icon: "growth",
        title: "Growth charts",
        text: "Log height, weight and development, and see how they change over time in charts.",
      },
      {
        icon: "vaccine",
        title: "Vaccine calendar",
        text: "Keep track of vaccines and never miss an upcoming one.",
      },
      {
        icon: "food",
        title: "Solid-food guide",
        text: "Readiness test, food guide, seasonal foods and recipes. Log allergen trials too.",
      },
      {
        icon: "mother",
        title: "Mother's health",
        text: "Charts for height, weight, blood pressure and blood sugar, daily mood tracking and postpartum support content.",
      },
      {
        icon: "vault",
        title: "Digital Health Vault",
        text: "Keep your test results and reports safely in one place.",
      },
      {
        icon: "voice",
        title: "Voice Journal and Emergency Card",
        text: "Record memories by voice. Reach key details like blood type and allergies fast with the Emergency Card.",
      },
    ],
  },
  trust: {
    title: "Your data is yours",
    items: [
      {
        title: "No ad tracking",
        text: "We don't track you for advertising.",
      },
      {
        title: "Deleting is up to you",
        text: "Use “Delete My Account” in the app to permanently delete your account and all your data.",
      },
      {
        title: "Tied to your account",
        text: "Your data is linked to your account. See our Privacy Policy for details.",
      },
    ],
    disclaimer:
      "My Tiny Baby is for general information only. It is not a substitute for diagnosis, treatment or a doctor's advice. Always consult your doctor about decisions regarding your health.",
  },
  faq: {
    title: "Frequently asked",
    items: [
      {
        q: "If I have more than one child, is each one tracked separately?",
        a: "Yes. Each child you add is tracked separately, with their own growth, feeding, sleep and vaccination records; you can switch between them using the profile selector on the Home screen.",
      },
      {
        q: "What is the Emergency Card, and when is it used?",
        a: "The Emergency Card is a summary card showing your blood type, allergies and critical notes at a glance. It's designed so someone with you, or a healthcare team, can quickly get key information in a health emergency.",
      },
      {
        q: "Can I use the app without an internet connection?",
        a: "Reminders you've set (medication, doctor visits) still notify you on time without internet, since they run on your device. Other sections, like Tracking and content screens, need an internet connection to load data.",
      },
      {
        q: "How can I delete my account, and what happens to my data?",
        a: "You can permanently delete your account and all your data from the Profile screen via “Delete My Account.” This cannot be undone; even if you sign up again with the same email, your old data will not return.",
      },
      {
        q: "Where is my data stored?",
        a: "Your data is stored on Google Cloud / Firebase infrastructure, in a European data center. See our Privacy Policy for more detail.",
      },
    ],
  },
  cta: {
    title: "Try My Tiny Baby",
    text: "Questions or suggestions? Write to us.",
    contact: SUPPORT_EMAIL,
  },
  footer: {
    privacy: "Privacy Policy",
    terms: "Terms of Use",
    kvkk: "KVKK Application",
    deleteAccount: "Delete account",
  },
};

export const content: Record<Locale, LandingContent> = { tr, en };
