interface FaqItem {
  question: string;
  answer: string;
}

const faqs: FaqItem[] = [
  {
    question: "Hangi karışım için nasıl bilgi vermeliyim?",
    answer:
      "Mağazamıza geldiğinizde veya telefonla iletişime geçtiğinizde, kullanım amacınızı (örneğin: sindirim, uyku, enerji), mevcut sağlık durumunuzu ve kullanmakta olduğunuz ilaçları belirtmeniz yeterlidir. Bu bilgilere göre size uygun karışım hazırlanır.",
  },
  {
    question: "Soğuk sıkım yağları nasıl saklamalıyım?",
    answer:
      "Soğuk sıkım yağlar, oda sıcaklığında, doğrudan güneş ışığından uzak, serin ve karanlık bir yerde saklanmalıdır. Buzdolabında saklamak gerekmez, ancak çok sıcak ortamlardan kaçınılmalıdır. Kapağı sıkıca kapatılmalı ve açıldıktan sonra 6-12 ay içinde tüketilmelidir.",
  },
  {
    question: "Baharatlar ne kadar süre taze kalır?",
    answer:
      "Taze çekilmiş baharatlar, cam kavanozlarda ve serin, kuru bir yerde saklandığında 6-12 ay boyunca aromasını korur. Nem ve ışıktan uzak tutulmalıdır. Öğütülmüş baharatlar, bütün baharatlara göre daha hızlı aroma kaybeder.",
  },
  {
    question: "Bitkisel karışımlar nasıl kullanılır?",
    answer:
      "Karışımlar genellikle kaynar suda demlenerek çay olarak tüketilir. Her karışım için özel kullanım talimatları verilir. Önerilen miktar, demleme süresi ve günlük kullanım sayısı paket üzerinde veya danışmanlık sırasında belirtilir.",
  },
];

export function MiniFaqList() {
  return (
    <section className="mt-14 space-y-4">
      <h2 className="text-sm font-semibold uppercase tracking-wide text-primary">
        Sık Sorulan Sorular
      </h2>
      <div className="space-y-4">
        {faqs.map((faq, idx) => (
          <div
            key={idx}
            className="rounded-xl border border-secondary/60 bg-secondary/20 p-4"
          >
            <h3 className="text-sm font-semibold text-primary">
              {faq.question}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-700">
              {faq.answer}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
