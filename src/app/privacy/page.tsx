export const metadata = {
  title: "Maxfiylik siyosati — Ilm AI",
  description: "Ilm AI qanday ma'lumot yig'adi, ishlatadi, kimga yuboradi va qanday o'chiriladi.",
};

// Public privacy policy for Google Play (com.ilmai.app 1.0.3) and the website.
// Written to match what actually ships: Google sign-in, age and grade, learning
// records, the textbook AI tutor (Google Gemini), push reminders and in-app /
// web account deletion. Website-only AI features still use OpenAI and keep
// that disclosure.
const DELETION_URL = "https://ilm-ai-backend-256x.onrender.com/account-deletion";

export default function PrivacyPage() {
  const updated = "2026-11-27";
  return (
    <main style={{ maxWidth: 760, margin: "0 auto", padding: "48px 22px 96px", lineHeight: 1.7 }}>
      <a href="/" style={{ opacity: 0.7, textDecoration: "none", fontWeight: 600 }}>‹ Ilm AI</a>
      <h1 style={{ fontSize: "2rem", fontWeight: 800, margin: "18px 0 6px" }}>Maxfiylik siyosati</h1>
      <p style={{ opacity: 0.6, marginTop: 0 }}>Oxirgi yangilanish: {updated}</p>

      <p>
        Ilm AI (&quot;biz&quot;, &quot;ilova&quot;) — maktab darsliklari asosidagi ta&apos;lim
        ilovasi: Biologiya, Fizika, Kimyo, O&apos;zbekiston tarixi va Jahon tarixi bo&apos;yicha
        darslar, mashqlar va darslikka tayangan AI yordamchi (Ilmo). Ushbu siyosat Android
        ilovasi (<b>com.ilmai.app</b>) va ilm-ai-edu.vercel.app veb-sayti uchun amal qiladi.
        Unda qanday ma&apos;lumot yig&apos;ishimiz, nima uchun ishlatishimiz, kimga yuborishimiz
        va qanday o&apos;chirishingiz mumkinligi tushuntiriladi.
      </p>

      <Section title="1. Biz yig'adigan ma'lumotlar">
        <ul>
          <li>
            <b>Hisob ma&apos;lumotlari:</b> Google orqali kirganingizda — ismingiz, elektron
            pochtangiz va Google hisob identifikatoringiz. Ismni Sozlamalarda o&apos;zgartirishingiz
            mumkin.
          </li>
          <li>
            <b>Profil:</b> yoshingiz, sinfingiz va tanlagan fanlaringiz, kunlik maqsadingiz.
          </li>
          <li>
            <b>Ixtiyoriy so&apos;rovnoma:</b> ilova haqida qayerdan bilganingiz, darajangiz va
            o&apos;qish sababingiz (bu savollarni o&apos;tkazib yuborish mumkin).
          </li>
          <li>
            <b>O&apos;quv ma&apos;lumotlari:</b> darslardagi javoblaringiz (yozma javoblar ham),
            taraqqiyot, XP, yulduzlar va seriya (streak).
          </li>
          <li>
            <b>AI yordamchiga yozilgan savollar</b> va siz yuborgan &quot;AI javobidan shikoyat&quot;
            xabarlari (shikoyat qilingan AI javobi matni saqlanadi).
          </li>
          <li>
            <b>Bildirishnoma tokeni:</b> eslatmalar yuborish uchun qurilmangizning push tokeni
            (faqat bildirishnomalarga ruxsat bersangiz).
          </li>
        </ul>
        <p>
          Mobil ilova joylashuv, kontaktlar, rasm, ovoz yoki fayllaringizga kirmaydi va reklama
          ko&apos;rsatmaydi.
        </p>
      </Section>

      <Section title="2. Ma'lumotlardan qanday foydalanamiz">
        <ul>
          <li>Hisobingizni yaratish va unga kirishni ta&apos;minlash.</li>
          <li>Darslarni ko&apos;rsatish, javoblarni tekshirish va taraqqiyotingizni saqlash.</li>
          <li>Sinfingiz va maqsadingizga mos dars yo&apos;lini taklif qilish.</li>
          <li>AI yordamchi orqali darslik asosida tushuntirish berish.</li>
          <li>AI javoblariga kelgan shikoyatlarni ko&apos;rib chiqish va sifatni yaxshilash.</li>
          <li>Eslatma bildirishnomalarini yuborish (agar yoqilgan bo&apos;lsa).</li>
        </ul>
        <p>Biz sizning shaxsiy ma&apos;lumotlaringizni <b>sotmaymiz</b> va reklama uchun ishlatmaymiz.</p>
      </Section>

      <Section title="3. Sun'iy intellekt (AI) va uchinchi tomonlar">
        <p>
          <b>Mobil ilovadagi AI yordamchi (Ilmo):</b> siz yozgan savol va tegishli darslik
          parchalari javob tayyorlash uchun <b>Google Gemini API</b>ga yuboriladi. Ismingiz,
          yoshingiz, elektron pochtangiz va hisob identifikatoringiz yuborilmaydi. Yordamchi
          suhbatlari bizning bazamizda saqlanmaydi; ular serverda vaqtincha, suhbat davomida
          turadi.
        </p>
        <p style={{ background: "rgba(240,180,60,.12)", border: "1px solid rgba(240,180,60,.35)", borderRadius: 12, padding: "12px 14px" }}>
          <b>Muhim:</b> Google Gemini API shartlariga ko&apos;ra, yuborilgan matnlar Google
          tomonidan o&apos;z xizmatlarini yaxshilash uchun ishlatilishi mumkin. Shu sababli AI
          yordamchiga shaxsiy yoki maxfiy ma&apos;lumot yozmang.
        </p>
        <p>
          <b>Veb-saytdagi AI funksiyalari</b> (chat, ovozli yordamchi, esse yoki nutqni baholash,
          hujjat yuklash) siz yuborgan matn, rasm yoki ovozni qayta ishlash uchun <b>OpenAI</b>
          xizmatiga yuboradi. Biz OpenAI&apos;ning ma&apos;lumot ulashish (data-sharing)
          dasturidan foydalanamiz, ya&apos;ni bu kontent OpenAI modellarini yaxshilash uchun ham
          ishlatilishi mumkin. Bu funksiyalar mobil ilovada yo&apos;q.
        </p>
        <p>Boshqa xizmatlar (faqat bizning nomimizdan ishlaydi):</p>
        <ul>
          <li><b>Google</b> — hisobga kirish (autentifikatsiya).</li>
          <li><b>Firebase Cloud Messaging</b> (Google) — eslatma bildirishnomalari.</li>
          <li><b>Render</b> (server) va <b>Neon</b> (ma&apos;lumotlar bazasi) — xizmatni ishga tushirish va ma&apos;lumotni saqlash.</li>
          <li><b>Vercel</b> — veb-saytni yetkazib berish.</li>
          <li><b>Sentry</b> — veb-saytdagi texnik xatoliklarni aniqlash (mobil ilovada ishlatilmaydi).</li>
          <li><b>Telegram</b> — faqat veb-saytda uni o&apos;zingiz ulasangiz (eslatmalar uchun).</li>
        </ul>
      </Section>

      <Section title="4. Bolalar">
        <p>
          Ilova maktab o&apos;quvchilari uchun. 13 yoshdan kichik foydalanuvchilar ilovadan ota-ona
          yoki vasiy nazorati va roziligi bilan foydalanishlari kerak. Ota-onalar 3-bo&apos;limda
          yozilganidek AI yordamchiga yozilgan savollar Google&apos;ga yuborilishini hisobga
          olishlari lozim. Farzandingiz ma&apos;lumotlarini o&apos;chirish uchun 6-bo&apos;limdagi
          yo&apos;ldan foydalaning yoki biz bilan bog&apos;laning.
        </p>
      </Section>

      <Section title="5. Ma'lumotni saqlash va xavfsizlik">
        <p>
          Barcha ma&apos;lumotlar ilova va server o&apos;rtasida shifrlangan (HTTPS) holda
          uzatiladi. Hisob va o&apos;quv ma&apos;lumotlarini hisobingiz mavjud ekan saqlaymiz.
          Hisobingiz o&apos;chirilganda profilingiz, taraqqiyotingiz, javoblaringiz, XP va
          shikoyatlaringiz o&apos;chiriladi. Ular server zaxira nusxalarida cheklangan muddat
          qolib, so&apos;ng yo&apos;qoladi. AI xizmatlariga (Google, OpenAI) allaqachon yuborilgan
          matnlar ularning o&apos;z qoidalariga ko&apos;ra saqlanadi.
        </p>
      </Section>

      <Section title="6. Hisobni o'chirish va sizning huquqlaringiz">
        <ul>
          <li>
            <b>Ilova ichida:</b> Profil → Sozlamalar → <b>Akkauntni o&apos;chirish</b>. Google orqali
            hisobingizni qayta tasdiqlaysiz va o&apos;chirishni tasdiqlaysiz.
          </li>
          <li>
            <b>Veb orqali (ilovasiz):</b>{" "}
            <a href={DELETION_URL} style={{ fontWeight: 700 }}>{DELETION_URL}</a>
          </li>
          <li>Ismingizni Sozlamalarda o&apos;zgartirish.</li>
          <li>Bildirishnomalarni telefon sozlamalarida o&apos;chirish.</li>
          <li>Ma&apos;lumotlaringiz haqida savol berish — quyidagi manzil orqali.</li>
        </ul>
      </Section>

      <Section title="7. O'zgarishlar">
        <p>
          Ushbu siyosatni vaqti-vaqti bilan yangilashimiz mumkin. Muhim o&apos;zgarishlar bo&apos;lsa,
          ilova yoki ushbu sahifa orqali xabar beramiz. Sahifa tepasidagi sana oxirgi yangilanishni
          ko&apos;rsatadi.
        </p>
      </Section>

      <Section title="8. Bog'lanish">
        <p>
          Savollar bo&apos;lsa biz bilan bog&apos;laning:{" "}
          <b>ashirovzulfiqor2@gmail.com</b>
        </p>
      </Section>

      <p style={{ opacity: 0.5, fontSize: ".9rem", marginTop: 40 }}>© 2026 Ilm AI</p>
    </main>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section style={{ marginTop: 28 }}>
      <h2 style={{ fontSize: "1.15rem", fontWeight: 700, marginBottom: 6 }}>{title}</h2>
      {children}
    </section>
  );
}
