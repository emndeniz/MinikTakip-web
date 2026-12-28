import type { Metadata } from "next";
import DraftBanner from "@/app/components/DraftBanner";

export const metadata: Metadata = {
  title: "Minicik — Kullanım Koşulları (Taslak)",
  robots: { index: false, follow: false },
};

export default function TermsV3() {
  return (
    <main className="container">
      <DraftBanner />

      <h1>Minicik — Kullanım Koşulları</h1>
      <div className="meta">Sürüm: v3 (taslak) · Son güncelleme: 28.12.2026</div>

      <p>
        Minicik&apos;i kullanarak aşağıdaki koşulları kabul etmiş olursunuz. Bu metin, proje
        ekibinin bugüne kadar aldığı ürün kararlarına dayanan bir taslaktır;{" "}
        <strong>hukuki bir görüş değildir</strong> ve hukuk danışmanı onayından
        (<code>OPS-003</code>) geçene kadar nihai kabul edilmemelidir.
      </p>

      <h2>Hizmetin Tanımı</h2>
      <p>
        Minicik, gebelik ve bebek/çocuk takibine yönelik bir mobil uygulamadır. Takip ekranı,
        Acil Kart, Dijital Sağlık Kasası, Alerjen Tanıtım Takibi, Sesli Günlük, Beslenme ve Diş
        Sağlığı rehberleri ve ebeveyn forumu gibi modüller sunar. AI Danışman özelliği şu anda devre dışıdır.
      </p>

      <h2>Tıbbi Tavsiye Değildir</h2>
      <p>
        Uygulamadaki içerik ve takip araçları bilgilendirme amaçlıdır;{" "}
        <strong>tıbbi teşhis, tedavi veya profesyonel sağlık tavsiyesinin yerine geçmez</strong>.
        Sağlığınız veya çocuğunuzun sağlığıyla ilgili kararlar için bir sağlık uzmanına
        danışmalısınız.
      </p>

      <h2>Hesabınız</h2>
      <p>
        Hesabınızla ilişkili bilgilerin doğruluğundan ve hesap güvenliğinden siz
        sorumlusunuz. Hesabınızı ve ilişkili tüm verilerinizi dilediğiniz zaman Profil
        ekranındaki &quot;Hesabımı Sil&quot; aksiyonuyla kalıcı olarak silebilirsiniz — bu işlem
        geri alınamaz. Forum yazıları bunun istisnasıdır; aşağıdaki Forum bölümüne bakın.
      </p>

      <h2>Fikri Mülkiyet</h2>
      <p>
        Uygulamanın tasarımı, yazılımı ve editöryal içeriği Minicik&apos;e aittir. Dijital
        Sağlık Kasası&apos;na veya Albüm&apos;e yüklediğiniz kendi içerikleriniz (belge, fotoğraf
        vb.) size aittir; bunları yalnızca hizmeti size sunmak amacıyla işleriz.
      </p>

      <h2>Kabul Edilebilir Kullanım</h2>
      <p>
        Kendi alanınızı kötüye kullanmayacaksınız. Albüm dahil olmak üzere uygulamaya
        eklediğiniz fotoğraf, not ve diğer içerikler pornografik veya müstehcen olamaz; şiddet
        içeremez, şiddeti överemez ya da teşvik edemez; nefret içeremez ve yasa dışı olamaz.
        Alanınızdaki içerikten siz sorumlusunuz.
      </p>

      <h2>Forum</h2>
      <ul>
        <li>
          Forumda yalnızca metin paylaşabilirsiniz. Gerçek adınız yerine sistemin atadığı anonim bir
          takma ad görünür.
        </li>
        <li>
          Paylaştığınız içerikten siz sorumlusunuz ve{" "}
          <a href="/community-rules/latest">Topluluk Kuralları</a>&apos;na uymayı kabul edersiniz.
        </li>
        <li>
          Yazılarınız size aittir. Bize, bunları yalnızca forumu işletmek, göstermek, denetlemek ve
          güvenliğini sağlamak için, münhasır olmayan ve ücretsiz bir kullanım izni verirsiniz.
        </li>
        <li>
          Yazılar yayımlanmadan önce yapay zekâ ile otomatik olarak denetlenir. Yazabilmek için bu
          denetime ayrıca açık rıza vermeniz gerekir; okumak için gerekmez.
        </li>
        <li>Üç farklı kullanıcının şikâyet ettiği içerik otomatik olarak gizlenir.</li>
        <li>
          Bu koşulları, Topluluk Kuralları&apos;nı veya hukuku ihlal eden içeriği önceden bildirmeden
          gizleyebilir ya da kaldırabilir, foruma erişiminizi kısıtlayabiliriz.
        </li>
        <li>
          Hesabınızı sildiğinizde konularınız ve yanıtlarınız silinmez; anonim takma adınızla
          görünmeye devam eder, hesabınızla bağı kalıcı olarak kaldırılır ve yukarıdaki kullanım izni
          bu yazılar için sürer.
        </li>
        <li>
          Forumdaki paylaşımlar diğer kullanıcıların deneyimleridir, tıbbi tavsiye değildir.
        </li>
      </ul>

      <h2>Değişiklikler</h2>
      <p>
        Bu koşullar değiştiğinde mevcut sürüm düzenlenmez; yeni bir sürüm
        olarak yayımlanır. Önemli değişikliklerde uygulama içinden ayrıca bilgilendirilirsiniz.
      </p>

      <h2>Uygulanacak Hukuk</h2>
      <p>
        Veri sorumlusunun tüzel kişiliği henüz kurulmadığı için bu bölüm (uygulanacak hukuk ve
        yetkili mahkeme) hukuk danışmanı onayıyla birlikte netleştirilecektir.
      </p>

      <footer className="page-footer">
        Minicik · <a href="/terms/latest">en güncel sürüme git</a>
      </footer>
    </main>
  );
}
