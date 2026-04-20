import Navbar from '@/components/navbar'
import Hero from '@/components/hero'
import About from '@/components/about'
import ProjectSection from '@/components/project-section'
import CtaForm from '@/components/cta-form'
import FloatingWidgets from '@/components/floating-widgets'
import Copyright from '@/components/copyright'

// ────────── Images from waterway-eg.com ──────────
const WW_BASE = 'https://properties.waterway-eg.com/wp-content/uploads/2023/07'

const northCoastUnits = [
  { name: 'شاليهات', image: `${WW_BASE}/Untitled-1_0001_Layer-5.jpg` },
  { name: 'تاون هاوس', image: `${WW_BASE}/Untitled-1_0004_Layer-2.jpg` },
  { name: 'توين هاوس', image: `${WW_BASE}/Untitled-1_0002_Layer-4.jpg` },
  { name: 'فيلات', image: `${WW_BASE}/Untitled-1_0003_Layer-3.jpg` },
]

const theViewUnits = [
  { name: 'شقق', image: `${WW_BASE}/Untitled-1_0003_Layer-3-1.jpg` },
  { name: 'دوبلكس', image: `${WW_BASE}/Untitled-1_0002_Layer-4-1.jpg` },
  { name: 'وحدات متنوعة', image: `${WW_BASE}/Untitled-1_0001_Layer-5-1.jpg` },
  { name: 'مجمع متكامل', image: `${WW_BASE}/Untitled-1_0000_Layer-6-1.jpg` },
]

const theWaterwayUnits = [
  { name: 'وحدات سكنية', image: `${WW_BASE}/12.jpg` },
  { name: 'بحيرات كريستالية', image: `${WW_BASE}/Untitled-1.jpg` },
  { name: 'مساحات خضراء', image: `${WW_BASE}/3-1024x576.jpg` },
  { name: 'مرافق فاخرة', image: `${WW_BASE}/2-1024x576.jpg` },
]

export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--cream)]">
      <Navbar />
      <Hero />
      <About />

      {/* Project 1: North Coast */}
      <ProjectSection
        id="north-coast"
        projectNumber="01"
        name="ذا واتر واي الساحل الشمالي"
        nameEn="The Waterway North Coast"
        tagline="في الساحل الشمالي عند الكيلو 186 في منطقة سيدي عبدالرحمن"
        description="تحتل القرية موقعًا متفردًا يجعلها متميزة عن القرى السياحية الأخرى الموجودة في الساحل الشمالي. تقع قرية ذا واتر واي في منطقة سيدي عبد الرحمن وتحديدًا في الكيلو 186، التي توجد بالقرب من رأس الحكمة التي تُعد من أجمل ثلاثة شواطئ على مستوى العالم."
        coverImage={`${WW_BASE}/3-1024x576.jpg`}
        location="الكيلو 186، سيدي عبدالرحمن، الساحل الشمالي"
        locationDetails={[
          'تقع في منطقة سيدي عبد الرحمن عند الكيلو 186، بالقرب من رأس الحكمة.',
          'تبعد عن مدينة العلمين الجديدة ثلث ساعة بالسيارة.',
          'الوصول إلى مطار الإسكندرية يستغرق حوالي ساعة ونصف.',
          'الانتقال إلى برج العرب يستغرق ساعة واحدة فقط.',
        ]}
        amenities={[
          'مولات تجارية ضخمة',
          'ألعاب مائية متنوعة',
          'حدائق ومتنزهات',
          'غرفة ساونا وسبا',
          'نادي صحي كبير',
          'جامع واسع',
          'جراج أسفل الأرض',
          'فنادق فاخرة',
        ]}
        units={northCoastUnits}
        bgDark={false}
      />

      {/* Project 2: The View */}
      <ProjectSection
        id="the-view"
        projectNumber="02"
        name="واتر واي ذا فيو"
        nameEn="Waterway The View"
        tagline="مجمع سكني متكامل داخل القاهرة الجديدة"
        description="يقع في القاهرة الجديدة تحديدًا في التجمع الخامس وهو أحد المناطق الأشهر في المدينة. يتواجد واتر واي ذا فيو في الجهة الأمامية من الجامعة الأمريكية تحديدًا في شارع التسعين الشمالي، كما أن الكمبوند ليس ببعيد عن الطريق الدائري مما يسمح بالوصول إليه من أكثر من مكان في القاهرة الجديدة."
        coverImage={`${WW_BASE}/2-1024x576.jpg`}
        location="شارع التسعين الشمالي، التجمع الخامس، القاهرة الجديدة"
        locationDetails={[
          'يقع في التجمع الخامس أمام الجامعة الأمريكية بشارع التسعين الشمالي.',
          'يبعد عن العاصمة الإدارية الجديدة حوالي 15 دقيقة فقط.',
          'على مسافة قصيرة من مصر الجديدة ومدينة نصر.',
          'قريب من مطار القاهرة الدولي وطريق السخنة.',
        ]}
        amenities={[
          'مركز طبي متكامل',
          'صيدلية مجهزة',
          'ملاعب رياضية',
          'منطقة ترفيهية للأطفال',
          'جراج على مساحة كبيرة',
          'نظام أمان متكامل',
          'حمامات سباحة',
          'مدارس دولية',
        ]}
        units={theViewUnits}
        bgDark={true}
      />

      {/* Project 3: The Waterway */}
      <ProjectSection
        id="the-waterway"
        projectNumber="03"
        name="ذا واتر واي"
        nameEn="The Waterway"
        tagline="يقع في قلب شارع التسعين الشمالي بالتجمع الخامس"
        description="يقع هذا الكمبوند الفخم في قلب شارع التسعين الشمالي أكثر شوارع التجمع الخامس حركة وحيوية، بجوار مشروعات سكنية أخرى تتسم بالجمال والفخامة. يضم الكمبوند بحيرات صناعية مياهها كريستالية ومساحات خضراء تضفي طابعًا طبيعيًا رائعًا على المشروع."
        coverImage={`${WW_BASE}/1-1024x576.jpg`}
        location="شارع التسعين الشمالي، التجمع الخامس"
        locationDetails={[
          'يقع في قلب شارع التسعين الشمالي، أكثر شوارع التجمع الخامس حركةً.',
          'بجوار كمبوند زيزينيا جاردنز وكمبوند حياة ريزيدنس.',
          'في مواجهة كمبوند جاليرا مون فالي 2 وكمبوند الباتيو 3.',
          'قريب جداً من الجامعة الأمريكية والجامعة الألمانية وجامعة المستقبل.',
        ]}
        amenities={[
          'سينما مميزة',
          'حمامات سباحة',
          'صالات ألعاب رياضية',
          'مول تجاري ضخم',
          'مساحات خضراء',
          'بحيرات صناعية كريستالية',
          'كاميرات مراقبة حديثة',
          'خدمات أمن وحراسة',
        ]}
        units={theWaterwayUnits}
        bgDark={false}
      />

      <CtaForm />
      <FloatingWidgets />
      <Copyright />
    </main>
  )
}
