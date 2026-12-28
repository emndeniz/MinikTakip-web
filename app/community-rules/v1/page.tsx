import type { Metadata } from "next";
import DraftBanner from "@/app/components/DraftBanner";

export const metadata: Metadata = {
  title: "Minicik — Topluluk Kuralları (Taslak)",
  robots: { index: false, follow: false },
};

export default function CommunityRulesV1() {
  return (
    <main className="container">
      <DraftBanner />

      <h1>Minicik — Topluluk Kuralları</h1>
      <div className="meta">Sürüm: v1 (taslak) · Son güncelleme: 28.12.2026</div>

      <p>
        Forum, aynı durumu yaşayan ebeveynlerin birbirine destek olduğu bir yer. Herkes için
        saygılı ve güvenli kalması için bu kurallar Genel Forum&apos;da ve tüm topluluklarda
        geçerlidir.
      </p>

      <h2>Neler Yasaktır</h2>
      <ul>
        <li>Nefret söylemi, taciz ve tehdit</li>
        <li>Küfür ve hakaret</li>
        <li>Cinsel içerik</li>
        <li>Spam ve reklam: ticari tanıtım, ürün satışı, tekrarlayan mesajlar</li>
        <li>Kişisel bilgi paylaşımı: gerçek ad, telefon, adres, çocuğunuzun veya başkasının bilgileri</li>
        <li>Tıbbi tavsiye, teşhis veya tedavi yönlendirmesi: başkasına ilaç, doz ya da tedavi önermek</li>
        <li>Çocukların güvenliğini tehlikeye atan veya hukuka aykırı her tür içerik</li>
      </ul>
      <p>
        Kendi deneyiminizi anlatabilir ve soru sorabilirsiniz. Forumda yalnızca metin paylaşılır;
        görsel ve bağlantı eklenemez.
      </p>

      <h2>Yazılar Nasıl Denetlenir</h2>
      <p>
        Konu ve yanıtlar yayımlanmadan önce yapay zekâ ile otomatik olarak denetlenir. Uygun
        bulunmayan yazı yayımlanmaz, durumunu yalnızca yazarı görür. Denetim yapılamazsa yazı
        kendiliğinden yayımlanmaz, beklemede kalır. Bir saat içinde en fazla 20 konu ve yanıt
        gönderebilirsiniz. Ayrıntılar:{" "}
        <a href="/forum-privacy/latest">Forum Aydınlatma Metni</a>.
      </p>

      <h2>Şikâyet Etme ve Engelleme</h2>
      <ul>
        <li>Her konu ve yanıtta &quot;Şikâyet Et&quot; seçeneği vardır. Şikâyet ettiğiniz içerik sizden hemen gizlenir.</li>
        <li>Üç farklı kullanıcının şikâyet ettiği içerik herkesten otomatik olarak gizlenir.</li>
        <li>&quot;Kullanıcıyı Engelle&quot; ile bir kişinin yazılarını görmeyi bırakabilirsiniz.</li>
      </ul>
      <p>
        Kuralları ihlal eden içeriği gizleyebilir veya kaldırabilir, ağır ya da tekrarlanan
        ihlallerde foruma erişimi kısıtlayabiliriz.
      </p>

      <h2>Tıbbi Uyarı</h2>
      <p>
        Forumdaki paylaşımlar diğer ebeveynlerin deneyimleridir, tıbbi tavsiye değildir ve doktor
        görüşünün yerine geçmez. Sağlık sorunlarınız için doktorunuza danışın.{" "}
        <strong>Acil durumda beklemeden 112&apos;yi arayın.</strong>
      </p>

      <h2>İletişim</h2>
      <p>
        Sorularınız, itirazlarınız ve bildirimleriniz için:{" "}
        <a href="mailto:kvkk@minicik.app">kvkk@minicik.app</a>
      </p>

      <footer className="page-footer">
        Minicik · <a href="/community-rules/latest">en güncel sürüme git</a>
      </footer>
    </main>
  );
}
