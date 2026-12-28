import type { Metadata } from "next";
import DraftBanner from "@/app/components/DraftBanner";

export const metadata: Metadata = {
  title: "Minicik — Forum Aydınlatma Metni (Taslak)",
  robots: { index: false, follow: false },
};

export default function ForumPrivacyV1() {
  return (
    <main className="container">
      <DraftBanner />

      <h1>Minicik — Forum Aydınlatma Metni</h1>
      <div className="meta">Sürüm: v1 (taslak) · Son güncelleme: 28.12.2026</div>

      <p>
        Bu metin, Minicik forumunu kullandığınızda kişisel verilerinizin nasıl işlendiğini 6698
        sayılı Kanun&apos;un (KVKK) 10. maddesi kapsamında anlatır. Uygulamanın geneli için{" "}
        <a href="/privacy/latest">Gizlilik Politikası</a> geçerlidir.
      </p>

      <h2>Veri Sorumlusu</h2>
      <p>
        Minicik&apos;i işleten şirket henüz resmi olarak kurulmadı. Kurulduğunda tüzel kişilik
        bilgileri bu bölüme eklenecek. Başvuru adresi:{" "}
        <a href="mailto:kvkk@minicik.app">kvkk@minicik.app</a>
      </p>

      <h2>İşlenen Veriler</h2>
      <ul>
        <li>Yazdığınız konu ve yanıt metinleri, dili ve zamanı</li>
        <li>Sistemin size atadığı anonim takma ad ve bu adın hesabınızla eşleşmesi</li>
        <li>Katıldığınız topluluklar, engellediğiniz takma adlar ve beğendiğiniz yanıtlar</li>
        <li>Yaptığınız şikâyetler: hangi içeriği, hangi nedenle şikâyet ettiğiniz</li>
        <li>Otomatik denetimin sonucu ve son bir saatte kaç yazı gönderdiğiniz</li>
        <li>Topluluk Kuralları&apos;nı kabulünüz ve yapay zekâ denetimi rızanızın kaydı</li>
      </ul>
      <p>
        Forum yazıları sizin veya çocuğunuzun sağlığıyla ilgili bilgi içerebilir. Lütfen kendinizin
        ya da çocuğunuzun kimliğini ortaya koyan bilgi yazmayın.
      </p>

      <h2>Kim Neyi Görür</h2>
      <p>
        Yayımlanan yazılarınızı, giriş yapmış tüm kullanıcılar anonim takma adınızla görür. Gerçek
        adınız, çocuğunuzun adı ve fotoğraflarınız forum ekranlarında gösterilmez. Katıldığınız
        topluluklar, engellemeleriniz ve hangi yanıtları beğendiğiniz diğer kullanıcılara
        gösterilmez. Bazı toplulukların adı bir sağlık durumuna işaret edebilir; bu nedenle
        topluluk üyeliğinizi sağlık verisi hassasiyetiyle ele alıyoruz.
      </p>

      <h2>İşleme Amaçları</h2>
      <ul>
        <li>Forumu sunmak: konu açma, yanıtlama, beğenme, arama ve yanıt bildirimi</li>
        <li>
          Yazıları yayımlanmadan önce <a href="/community-rules/latest">Topluluk Kuralları</a>
          &apos;na göre denetlemek
        </li>
        <li>Şikâyet edilen içeriği gizlemek, kötüye kullanımı ve aşırı gönderimi önlemek</li>
        <li>Forumun kullanımını yazı metni göndermeden, toplu olarak ölçmek</li>
      </ul>

      <h2>Hukuki Sebepler</h2>
      <p>
        Yazılarınızın yapay zekâ ile denetlenmek üzere yurt dışına aktarılması açık rızanıza
        dayanır. Forumun sunulması ve güvenliği için dayanılacak hukuki sebepler hukuk danışmanı
        onayıyla netleşecektir.
      </p>

      <h2>Yapay Zekâ ile Denetim ve Yurt Dışına Aktarım</h2>
      <p>
        Konu ve yanıtlarınız yayımlanmadan önce otomatik olarak denetlenir. Bunun için yazdığınız
        metin (varsa başlığıyla) ve dili, Google&apos;ın yapay zekâ hizmeti Gemini&apos;ye
        gönderilir. Takma adınız, hesap bilgileriniz ve topluluğunuz gönderilmez; ancak metnin
        içine yazdığınız her bilgi metinle birlikte gider. Yayımlanmış bir yazınız şikâyetler
        nedeniyle gizlenirse metni aynı amaçla bir kez daha gönderilebilir.
      </p>
      <p>
        Bu bir yurt dışına aktarımdır ve yalnızca <strong>açık rızanızla</strong> yapılır. Rıza
        vermezseniz forumu okuyabilir, ancak yazamazsınız. Rızanızı uygulamadaki Ayarlar
        ekranından istediğiniz zaman geri alabilirsiniz; geri almanız önceki işlemlerin hukuka
        uygunluğunu etkilemez.
      </p>
      <p>
        Google&apos;ın ücretli hizmet koşullarına göre gönderilen metinler Google ürünlerini
        geliştirmek için kullanılmaz. Google bu metinleri, yasaklı kullanımı tespit etmek ve yasal
        yükümlülükler için sınırlı bir süre kaydedebilir ve tesislerinin bulunduğu herhangi bir
        ülkede geçici olarak saklayabilir.
      </p>
      <p>
        Forum verilerinin kendisi Google Firebase altyapısında, <code>europe-west3</code>{" "}
        (Frankfurt) bölgesinde saklanır.
      </p>

      <h2>Otomatik Kararlar ve Şikâyetler</h2>
      <p>
        Uygun bulunmayan yazı yayımlanmaz ve durumunu yalnızca siz görürsünüz. Yayımlanmış bir
        içerik üç farklı kullanıcı tarafından şikâyet edilirse otomatik olarak gizlenir. Bu
        kararlar otomatik sistemlerle verilir. Bir karara itiraz etmek için{" "}
        <a href="mailto:kvkk@minicik.app">kvkk@minicik.app</a> adresine yazabilirsiniz.
      </p>

      <h2>Hesabınızı Sildiğinizde</h2>
      <ul>
        <li>
          Konularınız ve yanıtlarınız <strong>silinmez</strong>; anonim takma adınızla görünmeye
          devam eder. Yazılarla hesabınız arasındaki bağ kalıcı olarak kaldırılır.
        </li>
        <li>Topluluk üyelikleriniz, engellemeleriniz, beğenileriniz ve takma ad eşleşmeniz silinir.</li>
        <li>
          Yaptığınız şikâyetlerin kaydı, şikâyet edenin hesap kimliğiyle birlikte, ve otomatik
          denetim kayıtları kötüye kullanımı önlemek için saklanır.
        </li>
      </ul>
      <p>
        Yazınızın içinde sizi tanıtan bir bilgi varsa hesabınız silindikten sonra da görünür kalır.
        Bu tür yazıların kaldırılmasını, hesabınızı silmeden önce yukarıdaki adresten isteyin; bağ
        kaldırıldıktan sonra yazının size ait olduğunu doğrulayamayabiliriz.
      </p>

      <h2>Saklama</h2>
      <p>
        Kendi yanıtınızı sildiğinizde yanıt yayından kalkar, metni ise kötüye kullanım
        incelemeleri için sunucuda kalabilir ve kimseye gösterilmez. Forum yazıları, şikâyet ve
        denetim kayıtları için saklama süreleri hukuk danışmanı onayıyla netleşecektir.
      </p>

      <h2>Haklarınız</h2>
      <p>
        KVKK&apos;nın 11. maddesindeki haklarınız ve başvuru yolu için{" "}
        <a href="/kvkk/latest">KVKK Veri Sahibi Başvuru Kanalı</a> sayfasına bakın.
      </p>

      <footer className="page-footer">
        Minicik · <a href="/forum-privacy/latest">en güncel sürüme git</a>
      </footer>
    </main>
  );
}
