/** Comprehensive (شامل) offers — `name`/`label` stay Arabic for API payloads */
export const comprehensiveCompanies = [
  {
    name: "شركة ولاء للتأمين التعاوني",
    nameKey: "insurance.companies.walaa",
    logo: "/walaa.jpg",
    price: 1330.8,
    options: [
      { label: "تغطية شاملة مع الإصلاح", labelKey: "insurance.options.comprehensiveRepair", price: 280, checked: false },
      { label: "تغطية الحوادث الشخصية الشاملة ", labelKey: "insurance.options.comprehensivePersonal", price: 50, checked: false },
      { label: "تغطية الأضرار المادية   ", labelKey: "insurance.options.materialDamage", price: 200, checked: false },
      { label: " خدمة الطوارئ   ", labelKey: "insurance.options.emergency", price: 120, checked: false },
    ],
  },
  {
    name: "تكافل الراجحي",
    nameKey: "insurance.companies.alRajhi",
    logo: "/AlRajhi.svg",
    price: 940.5,
    options: [
      { label: "تغطية شاملة مع الإصلاح في الوكالة ", labelKey: "insurance.options.comprehensiveAgencyRepair", price: 380, checked: false },
      { label: "  تغطية الحوادث الشخصية الشاملة", labelKey: "insurance.options.comprehensivePersonal", price: 240, checked: false },
      { label: "تغطية الأضرار المادية والطبيعية", labelKey: "insurance.options.materialNaturalDamage", price: 300, checked: false },
      { label: " خدمة الطوارئ المميزة ", labelKey: "insurance.options.premiumEmergency", price: 180, checked: false },
    ],
  },
  {
    name: "بروج للتأمين التعاوني",
    nameKey: "insurance.companies.buruj",
    logo: "/buruj.png",
    price: 1422.2,
    options: [
      { label: "تغطية الحوادث الشخصية للسائق والركاب", labelKey: "insurance.options.driverPassengerCombined", price: 150, checked: false },
      { label: "تغطية الأضرار المادية للمركبة", labelKey: "insurance.options.vehicleMaterialDamage", price: 200, checked: false },
      { label: "تغطية السرقة والحريق ", labelKey: "insurance.options.theftFire", price: 180, checked: false },
      { label: "تغطية الزجاج الأمامي والخلفي ", labelKey: "insurance.options.glass", price: 100, checked: false },
    ],
  },
  {
    name: "سلامة للتأمين",
    nameKey: "insurance.companies.salamah",
    logo: "/salamih.webp",
    price: 3519.9,
    options: [
      { label: "  تغطية   شاملة للحوادث", labelKey: "insurance.options.comprehensiveAccidents", price: 200, checked: false },
      { label: "تغطية الأضرار الطبيعية", labelKey: "insurance.options.naturalDamage", price: 150, checked: false },
      { label: "تغطية الإصلاح في الوكالة ", labelKey: "insurance.options.agencyRepair", price: 250, checked: false },
    ],
  },
  {
    name: "ميدغلف السعودية",
    nameKey: "insurance.companies.medgulf",
    logo: "/medgulf.png",
    price: 2050,
    options: [
      { label: "مساعدة على الطريق", labelKey: "insurance.options.roadside", price: 30, checked: false },
      { label: "تغطية الأضرار المادية للمركبة", labelKey: "insurance.options.vehicleMaterialDamage", price: 200, checked: false },
      { label: "تغطية السرقة والحريق ", labelKey: "insurance.options.theftFire", price: 180, checked: false },
    ],
  },
  {
    name: "التأمين العربي التعاوني",
    nameKey: "insurance.companies.alarabia",
    logo: "/alarabia.webp",
    price: 2510,
    options: [
      { label: "تغطية الحوادث الشخصية للسائق ", labelKey: "insurance.options.driverPersonal", price: 60, checked: false },
      { label: "تغطية الأضرار المادية للمركبة", labelKey: "insurance.options.vehicleMaterialDamage", price: 200, checked: false },
      { label: "مساعدة على الطريق", labelKey: "insurance.options.roadside", price: 50, checked: false },
    ],
  },
  {
    name: "شركة الوطنية للتأمين",
    nameKey: "insurance.companies.alwataneh",
    logo: "/alwataneh.png",
    price: 2214,
    options: [
      { label: "تغطية الأضرار المادية للمركبة", labelKey: "insurance.options.vehicleMaterialDamage", price: 200, checked: false },
      { label: "مساعدة على الطريق", labelKey: "insurance.options.roadside", price: 50, checked: false },
    ],
  },
  {
    name: "شركة أمانة للتأمين التعاوني",
    nameKey: "insurance.companies.amana",
    logo: "/amana.jpg",
    price: 1730,
    options: [
      {
        label: "الوفاة والإصابة الجسدية والمصاريف الطبية للمؤمن له أو السائق المسمى",
        labelKey: "insurance.options.namedInsuredDeathMedical",
        price: 50,
        checked: false,
      },
    ],
  },
  {
    name: "جي.آي.جي",
    nameKey: "insurance.companies.gig",
    logo: "/gig.png",
    price: 1920,
    options: [
      { label: "الاصابة الجسدية للغير", labelKey: "insurance.options.tpBodily", price: 0, checked: true },
      { label: "تلف ممتلكات الغير", labelKey: "insurance.options.tpProperty", price: 0, checked: true },
      { label: "تغطية الحوادث الشخصية للسائق ", labelKey: "insurance.options.driverPersonal", price: 50, checked: false },
      { label: "تغطية الحوادث الشخصية للركاب ", labelKey: "insurance.options.passengerPersonal", price: 270, checked: false },
    ],
  },
  {
    name: "شركة الدرع العربي",
    nameKey: "insurance.companies.aldera",
    logo: "/aldera alarabi.webp",
    price: 1890,
    options: [
      { label: "مساعدة على الطريق", labelKey: "insurance.options.roadside", price: 25, checked: false },
      { label: "تغطية الحوادث الشخصية للسائق ", labelKey: "insurance.options.driverPersonal", price: 60, checked: false },
      { label: "تغطية الحوادث الشخصية للركاب ", labelKey: "insurance.options.passengerPersonal", price: 290, checked: false },
    ],
  },
  {
    name: "الخليجية العامة للتأمين",
    nameKey: "insurance.companies.gulf",
    logo: "/gulf.webp",
    price: 1180,
    options: [
      { label: "مساعدة على الطريق", labelKey: "insurance.options.roadside", price: 25, checked: false },
      { label: "تغطية الحوادث الشخصية للسائق ", labelKey: "insurance.options.driverPersonal", price: 60, checked: false },
      { label: "تغطية الحوادث الشخصية للركاب ", labelKey: "insurance.options.passengerPersonal", price: 290, checked: false },
    ],
  },
];
