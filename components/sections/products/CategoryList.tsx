import { CategoryCard } from "./CategoryCard";

const categories = [
  {
    title: "Taze Çekilmiş Baharatlar",
    description:
      "Baharatlarımız, siparişiniz öncesinde taze çekilerek aromasını ve etkisini korur. Karabiber, kimyon, zerdeçal, zencefil ve daha fazlası cam kavanozlarda saklanır.",
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=800&q=80",
    details: [
      "Sipariş anında taze çekim",
      "Cam kavanozlarda saklama",
      "Geniş baharat çeşitliliği",
      "Aroma ve kalite garantisi",
    ],
  },
  {
    title: "Kişiye Özel Bitkisel Karışımlar",
    description:
      "İhtiyacınızı dinleyerek, size özel bitkisel karışımlar hazırlıyoruz. Danışmanlık sürecinde kullanım amacınız, mevcut sağlık durumunuz ve tercihleriniz göz önünde bulundurulur.",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    details: [
      "Danışmanlık ile kişiye özel hazırlama",
      "Kullanım talimatları ve öneriler",
      "Şeffaf içerik bilgisi",
      "Takip ve destek",
    ],
  },
  {
    title: "Soğuk Sıkım Doğal Yağlar",
    description:
      "Soğuk sıkım yöntemiyle elde edilen doğal yağlarımız, ısıya maruz kalmadığı için besin değerlerini ve etkilerini korur. Zeytinyağı, badem yağı, çörek otu yağı ve daha fazlası.",
    image: "https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=800&q=80",
    details: [
      "Soğuk sıkım yöntemi",
      "Cam şişelerde saklama",
      "Işıktan korunma",
      "Geniş yağ çeşitliliği",
    ],
  },
  {
    title: "Aynı Gün Mağaza Teslimat",
    description:
      "İzmit içinde, çalışma saatlerimiz dahilinde siparişleriniz aynı gün mağazadan teslim edilir. Telefonla sipariş verebilir, mağazadan teslim alabilirsiniz.",
    image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&q=80",
    details: [
      "İzmit içi aynı gün teslimat",
      "Telefonla sipariş",
      "Mağazadan teslim alma",
      "Çalışma saatleri içinde hızlı servis",
    ],
  },
];

export function CategoryList() {
  return (
    <section className="space-y-6">
      {categories.map((category) => (
        <CategoryCard
          key={category.title}
          title={category.title}
          description={category.description}
          details={category.details}
          image={category.image}
        />
      ))}
    </section>
  );
}
