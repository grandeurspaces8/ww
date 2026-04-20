"use client";

import Hero from "@/components/Hero";
import LeadForm from "@/components/LeadForm";
import ProjectSection from "@/components/ProjectSection";
import Footer from "@/components/Footer";
import StickyContact from "@/components/StickyContact";

export default function Home() {
  return (
    <main className="min-h-screen bg-white" dir="rtl">
      <Hero />

      <LeadForm
        id="main-form"
        title="سجّل بياناتك"
        subtitle="يرجى تسجيل الاسم ورقم الموبايل وسيقوم أحد أفراد قسم المبيعات بالتواصل معك في أقرب وقت"
      />

      <ProjectSection
        id="northcoast"
        badgeText="الساحل الشمالي · كيلو 186"
        title="The Waterway North Coast"
        subtitle="في الساحل الشمالي عند الكيلو 186 في منطقة سيدي عبدالرحمن"
        heroImage="https://properties.waterway-eg.com/wp-content/uploads/2023/07/3-1024x576.jpg"
        units={[
          { label: "شاليهات", img: "https://properties.waterway-eg.com/wp-content/uploads/2023/07/Untitled-1_0001_Layer-5.jpg" },
          { label: "تاون هاوس", img: "https://properties.waterway-eg.com/wp-content/uploads/2023/07/Untitled-1_0004_Layer-2.jpg" },
          { label: "توين هاوس", img: "https://properties.waterway-eg.com/wp-content/uploads/2023/07/Untitled-1_0002_Layer-4.jpg" },
          { label: "فيلات", img: "https://properties.waterway-eg.com/wp-content/uploads/2023/07/Untitled-1_0003_Layer-3.jpg" },
        ]}
        locationPoints={[
          "تقع في منطقة سيدي عبد الرحمن، الكيلو 186، بالقرب من رأس الحكمة",
          "على بُعد ثلث ساعة بالسيارة من مدينة العلمين الجديدة",
          "ساعة ونصف من مطار الإسكندرية وساعة من برج العرب",
        ]}
        amenities={["مولات تجارية ضخمة","ألعاب مائية متنوعة","حدائق ومتنزهات","غرفة ساونا وسبا","نادي صحي كبير","جامع واسع","جراج أسفل الأرض","فنادق فخمة"]}
        mapImg="https://properties.waterway-eg.com/wp-content/uploads/2023/07/Untitled-1_0000_Layer-6.jpg"
        bgLight
      />

      <LeadForm id="nc-form" title="سجّل بياناتك" subtitle="تواصل معنا للاستفسار عن وحدات الساحل الشمالي" dark />

      <ProjectSection
        id="theview"
        badgeText="القاهرة الجديدة · التجمع الخامس"
        title="Waterway The View"
        subtitle="مجمع سكني متكامل داخل القاهرة الجديدة"
        heroImage="https://properties.waterway-eg.com/wp-content/uploads/2023/07/2-1024x576.jpg"
        units={[
          { label: "شقق", img: "https://properties.waterway-eg.com/wp-content/uploads/2023/07/Untitled-1_0003_Layer-3-1.jpg" },
          { label: "دوبلكس", img: "https://properties.waterway-eg.com/wp-content/uploads/2023/07/Untitled-1_0002_Layer-4-1.jpg" },
        ]}
        locationPoints={[
          "يقع في التجمع الخامس أمام الجامعة الأمريكية على شارع التسعين الشمالي",
          "على بُعد 15 دقيقة من العاصمة الإدارية الجديدة",
          "قريب من الطريق الدائري ومطار القاهرة ومصر الجديدة ومدينة نصر",
        ]}
        amenities={["مركز طبي متكامل","صيدلية مجهزة","ملاعب رياضية","منطقة ترفيهية للأطفال","جراج واسع","نظام أمان متكامل","حمامات سباحة","مدارس دولية"]}
        mapImg="https://properties.waterway-eg.com/wp-content/uploads/2023/07/Untitled-1_0000_Layer-6-1.jpg"
      />

      <LeadForm id="view-form" title="سجّل بياناتك" subtitle="تواصل معنا للاستفسار عن وحدات واتر واي ذا فيو" dark />

      <ProjectSection
        id="thewaterway"
        badgeText="شارع التسعين الشمالي · التجمع الخامس"
        title="The Waterway"
        subtitle="يقع في قلب شارع التسعين الشمالي بالتجمع الخامس"
        heroImage="https://properties.waterway-eg.com/wp-content/uploads/2023/07/1-1024x576.jpg"
        units={[]}
        singleImg="https://properties.waterway-eg.com/wp-content/uploads/2023/07/12.jpg"
        locationPoints={[
          "يقع في قلب شارع التسعين الشمالي، بجوار زيزينيا جاردنز وكمبوند حياة ريزيدنس",
          "في مواجهة جاليرا مون فالي 2 والباتيو 3، قريب جداً من الجامعة الأمريكية والجامعة الألمانية",
          "قريب من الطرق الرئيسية والمحاور والخدمات المتنوعة",
        ]}
        amenities={["سينما مميزة","حمامات سباحة","صالات ألعاب رياضية","مول تجاري ضخم","مساحات خضراء","بحيرات صناعية كريستالية","كاميرات مراقبة حديثة","خدمات أمن وحراسة"]}
        mapImg="https://properties.waterway-eg.com/wp-content/uploads/2023/07/Untitled-1.jpg"
        bgLight
      />

      <LeadForm
        id="footer-form"
        title="للاستفسار والتواصل مع قسم المبيعات"
        subtitle="سجّل بياناتك وسنتواصل معك في أقرب وقت"
        dark
      />

      <Footer />
      <StickyContact />
    </main>
  );
}
