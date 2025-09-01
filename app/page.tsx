"use client"

import { useState, useMemo } from "react"
import { Search, MapPin, Phone, Copy, Check, Globe, Facebook } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import { Toaster } from "@/components/ui/toaster"

// Location data
const locationsData = [
  {
    title: "ADRAR",
    location: "حي سقوان بالقرب من مسجد الامام المغيلي (جامع أڤوجيل )",
    phones: ["0660709353", "0660709328"],
  },
  {
    title: "CHLEF",
    location: 'حي بن سونة "لاسيتي" بجانب مقهى بن يوسف مقابل الدوش',
    phones: ["0770776674"],
  },
  {
    title: "LAGHOUAT",
    location: "Cite bouameur maamourah laghouat",
    phones: ["0770953193"],
  },
  {
    title: "OUM EL BOUAGHI",
    location: "حي المستقبل بجانب الولاية ام البواقي",
    phones: ["0770521708"],
  },
  {
    title: "BATNA",
    location:
      "حي برج الغولة طريق مصنع النسيج ( تيكستيل ) بجانب الثانوية الخاصة أجيال المستقبل [إبن رشد] سابقاً ، وسط المدينة باتنة",
    phones: ["0770518901", "0770776670", "0770314638", "0770314643"],
  },
  {
    title: "BEJAIA",
    location:
      "Zone industrielle edimco section 2 bâtiment A  A côté de cité somacob et la salle de sport power fitness femme",
    phones: ["0770114762", "0770753564"],
  },
  {
    title: "BEJAIA (AKBBOU)",
    location: "Trémie guendouza av. Mohamed boudiaf akbou 0601",
    phones: ["0770807317"],
  },
  {
    title: "BISKRA",
    location: "التعاونية العقارية الإزدهار",
    phones: ["0770522149"],
  },
  {
    title: "BECHAR",
    location: "حي البدر 600 مسكن",
    phones: ["0770451153"],
  },
  {
    title: "BLIDA",
    location: "Cité 180 logements Brakni Bâtiment C1 numéro 6 Blida",
    phones: ["0770967048"],
  },
  {
    title: "BLIDA (BOUFARIK )",
    location: "شارع سي بن يوسف حصة رقم 01 بوفاريك",
    phones: ["0770808317"],
  },
  {
    title: "BOUIRA",
    location: 'حي 24 مسكن تساهمي عمارة "ب" قطعة رقم (4) قسم "43" (فرشاتي)',
    phones: ["0770780702", "0541253862"],
  },
  {
    title: "TAMENRASSET",
    location:
      "qartier Mouflon derrière maison des finances (trésor)Tamenrasset ville \n    حي موفلون وراء دار المالية(تمنراست )",
    phones: ["0770780713"],
  },
  {
    title: "TEBESSA",
    location: "Trig Annaba (Quartier Bourgeois) à côté de Massjed Hamza",
    phones: ["0770507961"],
  },
  {
    title: "TLEMCEN",
    location: "Kiffane Lot Benchaib (derrière l'hôtel Ibis)",
    phones: ["0770451113"],
  },
  {
    title: "TLEMCEN (MAGHNIA)",
    location: "route de Oujda Hai Ouled Bensaber, Maghnia",
    phones: ["0770845020"],
  },
  {
    title: "TIARET",
    location: "بجانب اذاعة تيارت وسط المدينة",
    phones: ["0770750979"],
  },
  {
    title: "TIZI OUZOU",
    location: "Local N2 RDC coop le printemps rue cité Mohamed arezki coté 5 juillet à côté de DHL",
    phones: ["0770724616"],
  },
  {
    title: "TIZI OUZOU ( AZAZGA )",
    location: "محل رقم 01 طابق أرضي عمارة بي 2 حي 22 مسكن تيزي بوشن حصة 07",
    phones: ["0770898601"],
  },
  {
    title: "Alger (OUED SEMAR)",
    location: "Zone industrielle Oued Smar BP 02M Alger, 16309",
    phones: ["0770912502", "0770844961", "0770118225"],
  },
  {
    title: "Alger (KOUBA)",
    location: "Ferme pons garidi",
    phones: ["0770118214", "0770486105", "0770807467"],
  },
  {
    title: "Alger (CHERAGA)",
    location: "Cartier issat idir numero 03 cheraga",
    phones: ["0770114789"],
  },
  {
    title: "ALGER (BAB EL OUED)",
    location: "88 colonne lotfi bab el oued Alger",
    phones: ["0770807083", "0770845062"],
  },
  {
    title: "ALGER CENTRE (SACRE COEUR)",
    location: "rue SALAH, Alger Centre",
    phones: ["0770808228", "0770721404", "0770721375"],
  },
  {
    title: "ALGER (REGHAIA)",
    location: "حي 822 مسكن عميروش رغاية",
    phones: ["0770012586", "0770753408", "0770012593"],
  },
  {
    title: "ALGER (AIN BENIAN )",
    location: "alger",
    phones: ["0550332040", "0770753613"],
  },
  {
    title: "ALGER (DRARIA)",
    location: "حي دريوش 145 عمارة 7 محل 150 درارية",
    phones: ["0770808759"],
  },
  {
    title: "ALGER (BORDJ EL BAHRI)",
    location: "Alger plage",
    phones: ["0770912158"],
  },
  {
    title: "DJELFA",
    location: "Cite Mohamed chaabani 161 N 35 rue daira entre la pharmacie et la boulangerie de chaabani",
    phones: ["0770118242", "0770753611"],
  },
  {
    title: "DJELFA (Ain Oussara)",
    location: "حي محمد بوضياف ، شارع دبي مقابل محل سيفو كوسميتيك",
    phones: ["07 91 91 77 66", "0770 95 32 66"],
  },
  {
    title: "JIJEL",
    location: "رقم 02 شارع المجاهدين - باب الصور بجانب مخبر التحاليل بورويد",
    phones: ["0770300919"],
  },
  {
    title: "SETIF (EL EULMA)",
    location: "حي 100 مسكن تساهمي ع 10 رقم 102 العلمة",
    phones: ["0770521261", "0770301909"],
  },
  {
    title: "SETIF (EL HIDHAB)",
    location: "حي الهضاب وراء حديقة لعرائس",
    phones: ["0770876522", "0770751080"],
  },
  {
    title: "SETIF (AIN OULMANE)",
    location: "Rue 8 mai 1945 Ainoulmen -Setif",
    phones: ["0770751081"],
  },
  {
    title: "SAIDA",
    location: "العنوان حي الدرب العريق فوق البلدية",
    phones: ["0770751017", "0770898590"],
  },
  {
    title: "SKIKDA",
    location: "Rue Mohamed namous la monté de hammam darraji en face la direction sonalgaz",
    phones: ["0770451085"],
  },
  {
    title: "Sidi Bel Abbes",
    location: "حي العربي بن مهيدي رقم 36 شارع خيرة نبية القطعة 94 بلدية سيدي بلعباس",
    phones: ["0770486538"],
  },
  {
    title: "ANNABA",
    location: "11 rue necib arifa l'olympia à côté du bureau de main d'œuvre",
    phones: ["0770451061"],
  },
  {
    title: "ANNABA (EL BOUNI)",
    location: "Cité belle vue 900 logts à côté d'Algérie Télécom",
    phones: ["0770336039", "0770451061", "0770773406"],
  },
  {
    title: "GUELMA",
    location: "شارع حساني الصالح رقم ب90 قالمة",
    phones: ["0770520817"],
  },
  {
    title: "CONSTANTINE (El KHROUB)",
    location: "NOUVELLE VILLE UV 05",
    phones: ["0770753443", "0770844979"],
  },
  {
    title: "CONSTANTINE (Sidi mebrouk)",
    location: "Sidi mebrouk",
    phones: ["0770797329"],
  },
  {
    title: "MEDEA",
    location: "Pôle urbain Médéa",
    phones: ["0770091207"],
  },
  {
    title: "MOSTAGANEM",
    location:
      "24 rue bouzzouar miloud city nigrel à côté de la société nationale des transports terrestres et semi urbaine et aussi hammam Saida",
    phones: ["0770371420"],
  },
  {
    title: "MOSTAGANEM 2",
    location: "Mostaganem",
    phones: ["0770845070", "0770911624"],
  },
  {
    title: "MSILA",
    location: "شارع دبي وراء بنك الخليج",
    phones: ["0770486380"],
  },
  {
    title: "MSILA ( BOU SAADA)",
    location: "محل (أ) حي النصر 123/18 بلدية بوسعادة. بالقرب من جمعية كافل اليتيم",
    phones: ["0770898651"],
  },
  {
    title: "MASCARA (SIG)",
    location: "حي طريق شادلي ، طلعة محطة مسافرين طريق معسكر الشارع الثالث على اليسار",
    phones: ["0770797163"],
  },
  {
    title: "MASCARA",
    location: "la zone 8 la route de la salle des fêtes  bent el soltana",
    phones: ["0770775964"],
  },
  {
    title: "OUARGLA",
    location: "المخادمة طريق المقبرة اونفاص سوبيرات ميم",
    phones: ["0770559675"],
  },
  {
    title: "OURGLA (HASSI MESSAOUD)",
    location: "Derrière la CNAS À côté Yalidine",
    phones: ["0674273120"],
  },
  {
    title: "ORAN",
    location: "Trait d'union à côté feux rouges courbet",
    phones: ["0770966964", "0770797181", "0770753470"],
  },
  {
    title: "ORAN (BIR EL DJIR HAI SABAH )",
    location:
      'كتبنا في وهران حي الصباح على الطريق الكبيرة تع الطرامواي (100م فوق المحطة على اليسار) بجانب محلات "افرشة عمار " ،"Boutique Pour L " و مطعم "LeCoq".',
    phones: ["0770753696"],
  },
  {
    title: "ORAN ( MARVEL)",
    location: "Cité Othemania (ex-Maraval), Résidence Rosa Lina, en face de la cité de la Douane",
    phones: ["0770898647", "0770898629"],
  },
  {
    title: "EL BAYADH",
    location: "Auto route sid haj bahous en face pharmacie lahouel El bayadh",
    phones: ["0697603262"],
  },
  {
    title: "BORDJ  BOU ARRERIDJ",
    location: "شارع ب 15 تعاونية وراء مستشفى الاطفال بجانب متوسطة بوسعيد كمال",
    phones: ["0770520516"],
  },
  {
    title: "BOUMERDES",
    location: "Cite 11 décembre coopérative résidence zidane en face bella beauty",
    phones: ["0770114767", "0770721451"],
  },
  {
    title: "BOUMERDES (BORDJ MENAIEL)",
    location: "Les coopérative à côté des urgences",
    phones: ["0770772556"],
  },
  {
    title: "BOUMERDES (DELLYS)",
    location: "حي المجاهد المرحوم مزاري علي الطريق الوطني رقم 24",
    phones: ["0770912056"],
  },
  {
    title: "TISSEMSILT",
    location: "مقابل مقر الولاية بجانب المركز الطبي للشرطة",
    phones: ["0770808601"],
  },
  {
    title: "OUED SOUF",
    location: "حي الرمال طريق مجمع مصطفاوي بالقرب من مجمع السلام الطبي",
    phones: ["0770771833", "0654707097"],
  },
  {
    title: "KHENCHLA",
    location: "في النصر تحت سوق النساء خنشلة",
    phones: ["0770521072"],
  },
  {
    title: "SOUK AHRAS",
    location: 'حي الشهيد 2 حصة رقم 98 سوق أهراس "بجانب المركز الاستشفائي العسكري',
    phones: ["0770776689"],
  },
  {
    title: "TIPAZA",
    location: "Cite 50+20 logts LSP  TIPAZA",
    phones: ["0770797338"],
  },
  {
    title: "TIPAZA (HADJOUT)",
    location: "Face au lycée rekaizi",
    phones: ["0770807997"],
  },
  {
    title: "TIPAZA ( KOLEA )",
    location: "شارع بوناطيرو جلول مج 110 قسم 03 بلدية القليعة",
    phones: ["0770912305"],
  },
  {
    title: "MILA",
    location: "تونسي ميلة بجانب محطة الحافلات الديانسي سابقا تحت مستشفى طوبال",
    phones: ["0770300878"],
  },
  {
    title: "MILA (Chelghoum Laïd)",
    location: "شارع أول نوفمبر 1954 محل رقم 61 مكرر 05 بلدية شلغوم العيد",
    phones: ["0770898639"],
  },
  {
    title: "AIN DEFLA",
    location: "Ain Defla",
    phones: ["0770780589"],
  },
  {
    title: "NAAMA (mechria)",
    location: "Rue Taibi Ahmed a côté de CEM Madaoui centre ville de Mecheria",
    phones: ["0774031171"],
  },
  {
    title: "AIN TEMOUCHENT (BENISAF)",
    location: "N°22 Rue de la révolution benisaf ain temouchent",
    phones: ["0770797349"],
  },
  {
    title: "AIN TEMOUCHENT",
    location: "4 Rue Mohamed boudiaf - Les Castors - a coté du trésor",
    phones: ["0770868817"],
  },
  {
    title: "GHARDAIA",
    location: "شارع ديدوش مراد حي الحاج مسعود بلدية غرداية",
    phones: ["0770290590"],
  },
  {
    title: "RELIZANE",
    location: "Bd de la Republique, Relizane à côté de location Bakir",
    phones: ["0770783044"],
  },
  {
    title: "OULED DJELLAL",
    location: "قريب من مكتب يالدين و دائرة و مطعم الانس حي  تجزئة 28 قطعة  رقم 6",
    phones: ["0555132822"],
  },
  {
    title: "IN SALAH",
    location: "حي قصر العرب  سنترفيل",
    phones: ["0660776591"],
  },
  {
    title: "TOUGGOURT",
    location: "تقرت دراع  البروض",
    phones: ["0770999634", "0697052872"],
  },
  {
    title: "EL M'GHAIR",
    location: "حي 19 مارس بالقرب من المحكمة بجانب مكتبة الامارة للورق - المغير",
    phones: ["0770898640"],
  },
]

// Language translations
const translations = {
  ar: {
    title: "خريطة أندرسون",
    subtitle: "دليل الفروع الشامل - ابحث عن أقرب فرع إليك",
    search: "البحث في الفروع والمواقع...",
    filter: "اختر الولاية",
    all: "جميع الولايات",
    location: "العنوان",
    phones: "أرقام الاتصال",
    copy: "نسخ المعلومات",
    copied: "تم النسخ بنجاح!",
    noResults: "لم يتم العثور على نتائج",
    contact: "تواصل معنا",
    branches: "فرع",
  },
  fr: {
    title: "Anderson Map",
    subtitle: "Répertoire complet des succursales - Trouvez la plus proche",
    search: "Rechercher dans les succursales...",
    filter: "Sélectionner la wilaya",
    all: "Toutes les wilayas",
    location: "Adresse",
    phones: "Numéros de téléphone",
    copy: "Copier les informations",
    copied: "Copié avec succès!",
    noResults: "Aucun résultat trouvé",
    contact: "Nous contacter",
    branches: "succursale",
  },
  en: {
    title: "Anderson Map",
    subtitle: "Complete Branch Directory - Find Your Nearest Location",
    search: "Search branches and locations...",
    filter: "Select wilaya",
    all: "All wilayas",
    location: "Address",
    phones: "Phone Numbers",
    copy: "Copy Information",
    copied: "Successfully copied!",
    noResults: "No results found",
    contact: "Contact Us",
    branches: "branch",
  },
}

export default function LocationDirectory() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedWilaya, setSelectedWilaya] = useState("all")
  const [language, setLanguage] = useState<"ar" | "fr" | "en">("ar")
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const { toast } = useToast()

  const t = translations[language]

  const wilayas = useMemo(() => {
    const uniqueWilayas = [...new Set(locationsData.map((location) => location.title.split("(")[0].trim()))]
    return uniqueWilayas.sort().map((wilaya, index) => ({
      name: wilaya,
      displayName: `${index + 1} - ${wilaya}`,
    }))
  }, [])

  // Filter locations based on search and wilaya
  const filteredLocations = useMemo(() => {
    return locationsData.filter((location) => {
      const matchesSearch =
        searchTerm === "" ||
        location.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        location.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        location.phones.some((phone) => phone.includes(searchTerm))

      const matchesWilaya =
        selectedWilaya === "all" || location.title.toLowerCase().includes(selectedWilaya.toLowerCase())

      return matchesSearch && matchesWilaya
    })
  }, [searchTerm, selectedWilaya])

  const copyLocationInfo = async (location: (typeof locationsData)[0]) => {
    const socialMediaFormat = `🏢 ${location.title} - Anderson ${t.branches}

📍 ${t.location}:
${location.location}

📞 ${t.phones}:
${location.phones.join(" • ")}

#AndersonMap #Algeria #${location.title.replace(/\s+/g, "")} #Branches #Contact

---
للمزيد من الفروع: Anderson Map
Pour plus de succursales: Anderson Map
For more branches: Anderson Map`

    try {
      await navigator.clipboard.writeText(socialMediaFormat)
      setCopiedId(location.title)
      toast({
        description: t.copied,
        duration: 3000,
      })
      setTimeout(() => setCopiedId(null), 3000)
    } catch (err) {
      console.error("Failed to copy:", err)
      toast({
        description: "خطأ في النسخ / Erreur de copie / Copy error",
        variant: "destructive",
        duration: 3000,
      })
    }
  }

  return (
    <div className={`min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 ${language === "ar" ? "rtl" : "ltr"}`}>
      <header className="bg-white/95 backdrop-blur-md shadow-lg border-b border-slate-200 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-gradient-to-br from-orange-500 via-amber-500 to-yellow-500 rounded-2xl flex items-center justify-center shadow-xl">
                <MapPin className="w-8 h-8 text-white drop-shadow-sm" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-slate-800 text-balance">{t.title}</h1>
                <p className="text-slate-600 text-base font-medium">{t.subtitle}</p>
              </div>
            </div>

            {/* Language Selector */}
            <div className="flex items-center gap-3 bg-slate-100/80 backdrop-blur-sm rounded-xl p-3 shadow-sm">
              <Globe className="w-5 h-5 text-slate-600" />
              <Select value={language} onValueChange={(value: "ar" | "fr" | "en") => setLanguage(value)}>
                <SelectTrigger className="w-28 border-0 bg-transparent font-medium">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ar">العربية</SelectItem>
                  <SelectItem value="fr">Français</SelectItem>
                  <SelectItem value="en">English</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
              <Input
                placeholder={t.search}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-12 h-14 border-slate-200 focus:border-orange-400 focus:ring-orange-400/20 bg-white/80 backdrop-blur-sm shadow-sm text-base"
              />
            </div>
            <Select value={selectedWilaya} onValueChange={setSelectedWilaya}>
              <SelectTrigger className="w-full sm:w-72 h-14 border-slate-200 focus:border-orange-400 focus:ring-orange-400/20 bg-white/80 backdrop-blur-sm shadow-sm font-medium">
                <SelectValue placeholder={t.filter} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all" className="font-medium">
                  {t.all}
                </SelectItem>
                {wilayas.map((wilaya) => (
                  <SelectItem key={wilaya.name} value={wilaya.name} className="font-medium">
                    {wilaya.displayName}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="mt-4 text-sm text-slate-600 font-medium">
            {filteredLocations.length} {t.branches}
            {filteredLocations.length !== 1 ? (language === "ar" ? "" : "s") : ""}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Location Cards */}
        {filteredLocations.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredLocations.map((location, index) => (
              <Card
                key={index}
                className="group hover:shadow-2xl transition-all duration-300 border-slate-200 bg-white/90 backdrop-blur-sm hover:border-orange-200 hover:-translate-y-1 h-full flex flex-col"
              >
                <CardHeader className="pb-4 flex-shrink-0">
                  <CardTitle className="text-lg font-bold text-slate-800 flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-orange-100 to-amber-100 rounded-xl flex items-center justify-center group-hover:from-orange-200 group-hover:to-amber-200 transition-colors">
                      <MapPin className="w-6 h-6 text-orange-600" />
                    </div>
                    <span className="text-balance leading-tight">{location.title}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-5 flex-grow flex flex-col">
                  <div className="flex-grow space-y-4">
                    <div>
                      <p className="text-sm font-bold text-slate-700 mb-2 flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-orange-500" />
                        {t.location}:
                      </p>
                      <p className="text-sm text-slate-700 leading-relaxed text-pretty bg-slate-50 p-3 rounded-lg">
                        {location.location}
                      </p>
                    </div>

                    <div>
                      <p className="text-sm font-bold text-slate-700 mb-3 flex items-center gap-2">
                        <Phone className="w-4 h-4 text-orange-500" />
                        {t.phones}:
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {location.phones.map((phone, phoneIndex) => (
                          <Badge
                            key={phoneIndex}
                            variant="outline"
                            className="text-xs border-slate-300 text-slate-700 hover:bg-orange-50 hover:border-orange-300 transition-colors font-medium px-3 py-1"
                          >
                            <Phone className="w-3 h-3 mr-1.5" />
                            {phone}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>

                  <Button
                    onClick={() => copyLocationInfo(location)}
                    variant="outline"
                    size="sm"
                    className="w-full mt-auto h-11 border-orange-200 text-orange-700 hover:bg-orange-50 hover:border-orange-300 transition-all duration-200 font-semibold shadow-sm"
                  >
                    {copiedId === location.title ? (
                      <>
                        <Check className="w-4 h-4 mr-2 text-green-600" />
                        <span className="text-green-700">{t.copied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 mr-2" />
                        {t.copy}
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <MapPin className="w-12 h-12 text-slate-400" />
            </div>
            <h3 className="text-2xl font-bold text-slate-800 mb-4">{t.noResults}</h3>
            <p className="text-slate-600 max-w-md mx-auto text-lg">
              {language === "ar"
                ? "جرب تعديل كلمات البحث أو المرشح للعثور على الفرع المطلوب"
                : language === "fr"
                  ? "Essayez d'ajuster vos critères de recherche pour trouver la succursale souhaitée"
                  : "Try adjusting your search or filter criteria to find the branch you're looking for"}
            </p>
          </div>
        )}
      </main>

      <footer className="bg-white/95 backdrop-blur-md border-t border-slate-200 mt-20">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-amber-500 rounded-xl flex items-center justify-center shadow-lg">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <p className="text-sm text-slate-600 font-semibold">© 2024 Anderson Map. All rights reserved.</p>
            </div>
            <Button
              variant="outline"
              size="sm"
              asChild
              className="border-slate-300 hover:bg-slate-50 bg-transparent shadow-sm font-medium"
            >
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <Facebook className="w-4 h-4 text-blue-600" />
                {t.contact}
              </a>
            </Button>
          </div>
        </div>
      </footer>

      <Toaster />
    </div>
  )
}
