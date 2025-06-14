
export const newExercises = [

  {
    lessonId: 1,
    type: "MATCH",
    question: "قم بمطابقة الصورة مع مايوافقها  ",
    order: 1,
    challengeData: {
      left: [
        { value: "assets/images/boy.png" },
        { value: "assets/images/chair.png" },
        { value: "assets/images/oiseaux.png" },
        { value: "assets/images/khayma.png" },
        { value: "assets/images/trees.png" }
      ],
      right: [
        { value: "assets/images/1.png" },
        { value: "assets/images/2.png" },
        { value: "assets/images/5.png" },
        { value: "assets/images/3.png" },
        { value: "assets/images/4.png" }
      ],
      pairs: [
        { left: "assets/images/boy.png",    right: "assets/images/1.png" },
        { left: "assets/images/chair.png",  right: "assets/images/2.png" },
        { left: "assets/images/oiseaux.png",right: "assets/images/5.png" },
        { left: "assets/images/khayma.png", right: "assets/images/3.png" },
        { left: "assets/images/trees.png",  right: "assets/images/4.png" }
      ]
    }
  },
  {
    lessonId: 1,
    type: "DRAG_GAME",
    question: "ادخل حسب اللون:",
    order: 2,
    explanation: " الأحمر = 1  الأزرق = 3  الأخضر = 2",
    challengeData: {
      requiredShapes: { bullerdred: 1, bullerdblue: 3, bullerdgreen: 2 },
      initialShapes:  { bullerdred: 0, bullerdblue: 0, bullerdgreen: 0 }
    }
  },
  {
    lessonId: 1,
    type: "MATCH",
    question: "قم بمطابقة الأرقام المكتوبة مع رموزها",
    order: 3,
    challengeData: {
      left: [
        { value: "assets/images/one.jpg" },
        { value: "assets/images/two.jpg" },
        { value: "assets/images/three.jpg" },
        { value: "assets/images/four.jpg" },
        { value: "assets/images/five.jpg" }
      ],
      right: [
        { value: "assets/images/1.png" },
        { value: "assets/images/2.png" },
        { value: "assets/images/3.png" },
        { value: "assets/images/4.png" },
        { value: "assets/images/5.png" }
      ],
      pairs: [
        { left: "assets/images/one.jpg",   right: "assets/images/1.png" },
        { left: "assets/images/two.jpg",   right: "assets/images/2.png" },
        { left: "assets/images/three.jpg", right: "assets/images/3.png" },
        { left: "assets/images/four.jpg",  right: "assets/images/4.png" },
        { left: "assets/images/five.jpg",  right: "assets/images/5.png" }
      ]
    }
  },
  {
    lessonId: 1,
    type: "DRAG_DROP_MULTIPLE",
    question: "الحقيبة الحمراء _ الطفل والحقيبة الزرقاء _ الطفل",
    order: 4,
    challengeData: {
      dropZones: [
        { position: 1 },
        { position: 2 }
      ],
      options: [
        { value: "خلف" },
        { value: "أمام" }
      ],
      correct: [
        { zone: 1, value: "أمام" },
        { zone: 2, value: "خلف" }
      ]
    }
  },
  {
    lessonId: 1,
    type: "SELECT",
    question: "ما هي وضعية الطالب بالنسبة للأستاذة ؟",
    order: 5,
    challengeData: {
      explanation: "الطالب يجلس بجانب أستاذة"
    },
    challengeOptions: [
      { text: "فوق",   correct: false },
      { text: "بجانب",  correct: true  },
      { text: "خلف",    correct: false },
      { text: "وراء",    correct: false }
    ]
  },
  {
    lessonId: 1,
    type: "SELECT",
    question: "ما هي وضعية الطالب بالنسبة للأستاذة ؟",
    order: 6,
    challengeData: {
      explanation: "الطالب مقابل المعلم مباشرةً"
    },
    challengeOptions: [
      { text: "مقابل", correct: true  },
      { text: "خلف",   correct: false },
      { text: "فوق",  correct: false },
      { text: "وراء",    correct: false }
    ]
  },
  {
    lessonId: 1,
    type: "SELECT",
    question: "ما هي وضعية الطفلة بالنسبة لسيارة ؟",
    order: 7,
    challengeData: {
      explanation: "الطالب يقف خلف السيارة"
    },
    challengeOptions: [
      { text: "مقابل", correct: false },
      { text: "أمام",   correct: false },
      { text: "على يمين",  correct: false },
      { text: "وراء",    correct: true  }
    ]
  },
  {
    lessonId: 1,
    type: "SELECT",
    question: "ما هي وضعية الطفلة بالنسبة للسيارة ؟",
    order: 8,
    challengeData: {
      explanation: "الطالب يقف أمام السيارة"
    },
    challengeOptions: [
      { text: "على يسار", correct: false },
      { text: "أمام",   correct: true  },
      { text: "بجانب",  correct: false },
      { text: "خلف",    correct: false }
    ]
  },
  {
    lessonId: 1,
    type: "SELECT",
    question: "أين وضع الطفل سماعة الهاتف؟",
    order: 9,
    challengeData: {
      explanation: "الاستخدام الصحيح للهاتف يتطلب وضعه على الأذن"
    },
    challengeOptions: [
      { text: "فمه", correct: false },
      { text: "عينه", correct: false },
      { text: "أذنه", correct: true  },
      { text: "أنفه", correct: false }
    ]
  },
  {
    lessonId: 1,
    type: "SELECT",
    question: "ماذا يستخدم سامي لاستكشاف السماء؟",
    order: 10,
    challengeData: {
      explanation: "نراقب الأشياء البعيدة بأعيننا"
    },
    challengeOptions: [
      { text: "فمه", correct: false },
      { text: "عينه", correct: true  },
      { text: "أذنه", correct: false },
      { text: "أنفه", correct: false }
    ]
  },
  {
    lessonId: 1,
    type: "SELECT",
    question: "ماذا تفعل سارة؟",
    order: 11,
    challengeData: {
      explanation: "سارة تشم وردة في الحديقة"
    },
    challengeOptions: [
      { text: "تستمع للموسيقى", correct: false },
      { text: "تشرب الماء",      correct: false },
      { text: "تشم وردة",       correct: true  }
    ]
  },
  {
    lessonId: 1,
    type: "SELECT",
    question: "أمين قال أن الآيس كريم؟",
    order: 12,
    challengeData: {
      explanation: "استمتع أمين بالطعم الحلو للآيس كريم"
    },
    challengeOptions: [
      { text: "حلو", correct: true },
      { text: "مر",  correct: false }
    ]
  },
  {
    lessonId: 2,
    type: "MATCH",
    question: "طابق الحواس مع ما تستكشفه",
    order: 1,
    challengeData: {
      left: [
        { value: "assets/images/eye.png" },
        { value: "assets/images/ear.png" },
        { value: "assets/images/nose.png" },
        { value: "assets/images/hand.png" },
        { value: "assets/images/tongue.png" }
      ],
      right: [
        { value: "assets/images/rainbow.jpg" },
        { value: "assets/images/bell.png" },
        { value: "assets/images/roses.png" },
        { value: "assets/images/hotwater.jpg" },
        { value: "assets/images/swee.png" }
      ],
      pairs: [
        { left: "assets/images/eye.png",    right: "assets/images/rainbow.jpg" },
        { left: "assets/images/ear.png",    right: "assets/images/bell.png" },
        { left: "assets/images/nose.png",   right: "assets/images/roses.png" },
        { left: "assets/images/hand.png",   right: "assets/images/hotwater.jpg" },
        { left: "assets/images/tongue.png", right: "assets/images/swee.png" }
      ]
    }
  },



  {
    lessonId: 2,
    type: "DRAG_DROP_MULTIPLE",
    question: "الأشجار _ الخيام",
    order: 2,
    challengeData: {
      dropZones: [{ position: 1 }],
      options: [
        { value: "أكثر من" },
        { value: "أقل من" }
      ],
      correct: [
        { zone: 1, value: "أكثر من" }
      ]
    }
  },

  // Exercise 14 → DRAG_DROP_MULTIPLE
  {
    lessonId: 2,
    type: "DRAG_DROP_MULTIPLE",
    question: "الخيام _ الكراسي",
    order: 3,
    challengeData: {
      dropZones: [{ position: 1 }],
      options: [
        { value: "أكثر من" },
        { value: "أقل من" }
      ],
      correct: [
        { zone: 1, value: "أكثر من" }
      ]
    }
  },

  // Exercise 15 → SELECT
  {
    lessonId: 2,
    type: "SELECT",
    question: "هل الكراسي أكثر أم أقل من الطيور؟",
    order: 4,
    challengeData: { explanation: "هناك كراسي أقل مقارنة بالطيور في المشهد" },
    challengeOptions: [
      { text: "أكثر من", correct: false },
      { text: "أقل من", correct: true }
    ]
  },

  // Exercise 16 → SELECT
  {
    lessonId: 2,
    type: "SELECT",
    question: " الموز أكثر من التفاح",
    order: 5,
    challengeData: { explanation: "تظهر الصورة كمية أكبر من الموز مقارنة بالتفاح" },
    challengeOptions: [
      { text: "صحيح", correct: true },
      { text: "خطأ", correct: false }
    ]
  },

  // Exercise 17 → SELECT
  {
    lessonId: 2,
    type: "SELECT",
    question: "التفاح أقل من البرتقال",
    order: 6,
    challengeData: { explanation: "هناك تفاح أقل مقارنة بالبرتقال في الصورة" },
    challengeOptions: [
      { text: "صحيح", correct: true },
      { text: "خطأ", correct: false }
    ]
  },

  // Exercise 18 → SELECT
  {
    lessonId: 2,
    type: "SELECT",
    question: "البرتقال أكثر من الموز",
    order: 7,
    challengeData: { explanation: "تظهر الصورة برتقال أقل مقارنة بالموز" },
    challengeOptions: [
      { text: "صحيح", correct: false },
      { text: "خطأ", correct: true }
    ]
  },

  // Exercise 19 → SELECT
  {
    lessonId: 2,
    type: "SELECT",
    question: "  القريصات أكثر من الخشيبات",
    order: 8,
    challengeData: { explanation: "نعم، هناك قريصات أكثر من الخشيبات" },
    challengeOptions: [
      { text: "صحيح", correct: true },
      { text: "خطأ", correct: false }
    ]
  },

  // Exercise 20 → SELECT
  {
    lessonId: 2,
    type: "SELECT",
    question: "الخشيبات أقل من القريصات",
    order: 9,
    challengeData: { explanation: "خطأ، هناك أقراص أكثر من الخشب" },
    challengeOptions: [
      { text: "صحيح", correct: true },
      { text: "خطأ", correct: false }
    ]
  },

  // Exercise 21 → DRAG_DROP_MULTIPLE
  {
    lessonId: 2,
    type: "DRAG_DROP_MULTIPLE",
    question: "الملاعق _ الأكواب، الأكواب _ الملاعق",
    order: 10,
    challengeData: {
      dropZones: [{ position: 1 }, { position: 2 }],
      options: [
        { value: "أكثر من" },
        { value: "أقل من" }
      ],
      correct: [
        { zone: 1, value: "أقل من" },
        { zone: 2, value: "أكثر من" }
      ]
    }
  },

  // Exercise 22 → DRAG_GAME
  {
    lessonId: 2,
    type: "DRAG_GAME",
    question: "أكمل الرسم",
    order: 11,
    explanation: "مطلوب: 4 دوائر",
    challengeData: {
      requiredShapes: { circle: 4 },
      initialShapes: { circle: 1 }
    }
  },

  // Exercise 23 → DRAG_GAME
  {
    lessonId: 2,
    type: "DRAG_GAME",
    question: "أكمل الرسم ",
    order: 12,
    explanation: "مطلوب: 5 مربعات",
    challengeData: {
      requiredShapes: { square: 5 },
      initialShapes: { square: 1 }
    }
  },

  // Exercise 24 → DRAG_GAME
  {
    lessonId: 3,
    type: "DRAG_GAME",
    question: "أكمل الرسم",
    order: 1,
    explanation: "مطلوب: 3 مثلثات",
    challengeData: {
      requiredShapes: { triangle: 3 },
      initialShapes: { triangle: 1 }
    }
  },

  // Exercise 25 → DRAG_GAME
  {
    lessonId: 3,
    type: "DRAG_GAME",
    question: "أكمل الرسم",
    order: 2,
    explanation: "مطلوب: 2 خشيبات",
    challengeData: {
      requiredShapes: { woodn: 2 },
      initialShapes: { woodn: 1 }
    }
  },

  // Exercise 26 → SELECT
  {
    lessonId: 3,
    type: "SELECT",
    question: "سيارات مريم ___ سيارات أمين",
    order: 3,
    challengeData: { explanation: "مريم لديها سيارات أكثر من أمين" },
    challengeOptions: [
      { text: "أكثر من", correct: true },
      { text: "أقل من", correct: false }
    ]
  },

  // Exercise 27 → DRAG_DROP_MULTIPLE
  {
    lessonId: 3,
    type: "DRAG_DROP_MULTIPLE",
    question: "مريم تمتلك _ سيارات و أمين يمتلك _ سيارات",
    order: 4,
    challengeData: {
      dropZones: [{ position: 1 }, { position: 2 }],
      options: [
        { value: "6" },
        { value: "7" },
        { value: "8" },
        { value: "9" }
      ],
      correct: [
        { zone: 1, value: "8" },
        { zone: 2, value: "7" }
      ]
    }
  },

  // Exercise 28 → DRAG_GAME
  {
    lessonId: 3,
    type: "DRAG_GAME",
    question: "ارسم 6 أقراص",
    order: 5,
    challengeData: {
      requiredShapes: { circle: 6 },
      initialShapes: { circle: 0 }
    }
  },

  // Exercise 29 → DRAG_GAME
  {
    lessonId: 3,
    type: "DRAG_GAME",
    question: "ارسم 7 أقراص",
    order: 6,
    challengeData: {
      requiredShapes: { circle: 7 },
      initialShapes: { circle: 0 }
    }
  },

  // Exercise 30 → DRAG_GAME
  {
    lessonId: 3,
    type: "DRAG_GAME",
    question: "ارسم 8 أقراص",
    order: 7,
    explanation: "مطلوب: 8 دوائر",
    challengeData: {
      requiredShapes: { circle: 8 },
      initialShapes: { circle: 0 }
    }
  },

  // Exercise 31 → SELECT
  {
    lessonId: 3,
    type: "SELECT",
    question: "لماذا لا يستطيع هذا الرجل التحرك بسهولة من مكان لآخر؟",
    order: 8,
    challengeData: { explanation: "هذا الرجل لا يستطيع التحرك بسهولة لأنه لا يرى" },
    challengeOptions: [
      { text: "لا يسمع", correct: false },
      { text: "لا يشم",  correct: false },
      { text: "لا يرى",  correct: true }
    ]
  },

  // Exercise 32 → DRAG_DROP_MULTIPLE
  {
    lessonId: 3,
    type: "DRAG_DROP_MULTIPLE",
    question: "النجار يضع على عينيه _ وعلى أذنيه _ وعلى أنفه _",
    order: 9,
    challengeData: {
      dropZones: [{ position: 1 }, { position: 2 }, { position: 3 }],
      options: [
        { value: "نظارات واقية" },
        { value: "قناع تنفس" },
        { value: "سدادات أذن واقية" }
      ],
      correct: [
        { zone: 1, value: "نظارات واقية" },
        { zone: 2, value: "سدادات أذن واقية" },
        { zone: 3, value: "قناع تنفس" }
      ]
    }
  },

  // Exercise 33 → SELECT
  {
    lessonId: 3,
    type: "SELECT",
    question: "هل ما فعله النجار مفيد أم غير مفيد؟",
    order: 10,
    challengeData: { explanation: "ما فعله النجار كان مفيدًا لأنه حمى نفسه" },
    challengeOptions: [
      { text: "غير مفيد", correct: false },
      { text: "مفيد",     correct: true }
    ]
  },

  // Exercise 34 → SELECT
  {
    lessonId: 3,
    type: "SELECT",
    question: "الاستماع للموسيقى سلوك مفيد أم ضار؟",
    order: 11,
    challengeData: { explanation: "الاستماع للموسيقى سلوك ضار" },
    challengeOptions: [
      { text: "سلوك مفيد", correct: false },
      { text: "سلوك ضار", correct: true }
    ]
  },

  // Exercise 35 → SELECT
  {
    lessonId: 3,
    type: "SELECT",
    question: "استحمام الطفل سلوك مفيد أم ضار؟",
    order: 12,
    challengeData: { explanation: "استحمام الطفل سلوك مفيد" },
    challengeOptions: [
      { text: "سلوك مفيد", correct: true },
      { text: "سلوك ضار",  correct: false }
    ]
  },

  // Exercise 36 → SELECT
  {
    lessonId: 3,
    type: "SELECT",
    question: "تنظيف الطفلة لأسنانها سلوك مفيد أم ضار؟",
    order: 13,
    challengeData: { explanation: "تفريش الأسنان سلوك مفيد" },
    challengeOptions: [
      { text: "سلوك مفيد", correct: true },
      { text: "سلوك ضار",  correct: false }
    ]
  },

  // Exercise 38 → SELECT
  {
    lessonId: 4,
    type: "SELECT",
    question: "كم عدد السمك الأحمر؟",
    order: 1,
    challengeData: { explanation: "هناك سمكتان حمراوان" },
    challengeOptions: [
      { text: "2", correct: true },
      { text: "6", correct: false },
      { text: "8", correct: false },
      { text: "3", correct: false }
    ]
  },

  // Exercise 39 → SELECT
  {
    lessonId: 4,
    type: "SELECT",
    question: "كم عدد السمك الأخضر؟",
    order: 2,
    challengeData: { explanation: "هناك ثلاث سمكات خضراء" },
    challengeOptions: [
      { text: "4", correct: false },
      { text: "6", correct: false },
      { text: "8", correct: false },
      { text: "3", correct: true }
    ]
  },

  // Exercise 40 → SELECT
  {
    lessonId: 4,
    type: "SELECT",
    question: "كم عدد السمك الأصفر؟",
    order: 3,
    challengeData: { explanation: "هناك تسع سمكات صفراء" },
    challengeOptions: [
      { text: "3", correct: false },
      { text: "6", correct: false },
      { text: "8", correct: false },
      { text: "9", correct: true }
    ]
  },



  // Exercise 41 → MATCH
  {
    lessonId: 4,
    type: "MATCH",
    question: "قم بمطابقة الأرقام مع كمياتها",
    order: 4,
    challengeData: {
      left: [
        { value: "assets/images/66.jpg" },
        { value: "assets/images/77.jpg" },
        { value: "assets/images/88.jpg" },
        { value: "assets/images/99.jpg" },
      ],
      right: [
        { value: "assets/images/6pens.png" },
        { value: "assets/images/7pens.png" },
        { value: "assets/images/8pens.png" },
        { value: "assets/images/9pens.png" },
      ],
      pairs: [
        { left: "assets/images/66.jpg", right: "assets/images/6pens.png" },
        { left: "assets/images/77.jpg", right: "assets/images/7pens.png" },
        { left: "assets/images/88.jpg", right: "assets/images/8pens.png" },
        { left: "assets/images/99.jpg", right: "assets/images/9pens.png" },
      ]
    }
  },

  // Exercise 42 → DRAG_GAME
  {
    lessonId: 4,
    type: "DRAG_GAME",
    question: "اكمل 9 خشيبات",
    order: 5,
    explanation: "مطلوب: 9",
    challengeData: {
      requiredShapes: { woodn: 9 },
      initialShapes:  { woodn: 2 },
    }
  },

  // Exercise 43 → DRAG_GAME
  {
    lessonId: 4,
    type: "DRAG_GAME",
    question: "اكمل 6 خشيبات",
    order: 6,
    explanation: "مطلوب: 6",
    challengeData: {
      requiredShapes: { woodn: 6 },
      initialShapes:  { woodn: 2 },
    }
  },

  // Exercise 44 → DRAG_GAME
  {
    lessonId: 4,
    type: "DRAG_GAME",
    question: "اكمل 8 خشيبات",
    order: 7,
    explanation: "مطلوب: 8",
    challengeData: {
      requiredShapes: { woodn: 8 },
      initialShapes:  { woodn: 3 },
    }
  },

  // Exercise 45 → DRAG_DROP_MULTIPLE
  {
    lessonId: 4,
    type: "DRAG_DROP_MULTIPLE",
    question: "القطة _ الطاولة، الكلب _ الطاولة",
    order: 8,
    challengeData: {
      dropZones: [{ position: 1 }, { position: 2 }],
      options: [
        { value: "فوق" },
        { value: "تحت" }
      ],
      correct: [
        { zone: 1, value: "فوق" },
        { zone: 2, value: "تحت" }
      ]
    }
  },

  // Exercise 46 → SELECT
  {
    lessonId: 4,
    type: "SELECT",
    question: "الكرة الخضراء _ الطاولة",
    order: 9,
    challengeData: { explanation: "الكرة الخضراء على الطاولة" },
    challengeOptions: [
      { text: "تحت", correct: false },
      { text: "على", correct: true }
    ]
  },

  // Exercise 47 → SELECT
  {
    lessonId: 4,
    type: "SELECT",
    question: "الكرة الزرقاء _ الطاولة",
    order: 10,
    challengeData: { explanation: "الكرة الزرقاء تحت الطاولة" },
    challengeOptions: [
      { text: "تحت", correct: true },
      { text: "على", correct: false }
    ]
  },

  // Exercise 48 → DRAG_DROP_MULTIPLE
  {
    lessonId: 4,
    type: "DRAG_DROP_MULTIPLE",
    question: "عدد الطيور تحت الشجرة _، عدد الطيور على الشجرة _، عدد الطيور في أعلى الشجرة _",
    order: 11,
    challengeData: {
      dropZones: [{ position: 1 }, { position: 2 }, { position: 3 }],
      options: [
        { value: "3" },
        { value: "2" },
        { value: "4" },
        { value: "1" },
        { value: "5" }
      ],
      correct: [
        { zone: 1, value: "1" },
        { zone: 2, value: "5" },
        { zone: 3, value: "2" }
      ]
    }
  },

  // Exercise 49 → SELECT
  {
    lessonId: 4,
    type: "SELECT",
    question: "كم عدد الطيور؟",
    order: 12,
    challengeData: { explanation: "هناك 10 طيور" },
    challengeOptions: [
      { text: "5", correct: false },
      { text: "6", correct: false },
      { text: "10", correct: true },
      { text: "8", correct: false }
    ]
  },

  // Exercise 50 → SELECT
  {
    lessonId: 4,
    type: "SELECT",
    question: "كم عدد الحمام؟",
    order: 13,
    challengeData: { explanation: "هناك 4 حمامات" },
    challengeOptions: [
      { text: "5", correct: false },
      { text: "4", correct: true },
      { text: "7", correct: false },
      { text: "2", correct: false }
    ]
  },

  // Exercise 51 → SELECT
  {
    lessonId: 4,
    type: "SELECT",
    question: "كم عصفور؟",
    order: 14,
    challengeData: { explanation: "هناك 6 عصافير" },
    challengeOptions: [
      { text: "6", correct: true },
      { text: "4", correct: false },
      { text: "7", correct: false },
      { text: "2", correct: false }
    ]
  },

  // Exercise 52 → SELECT
  {
    lessonId: 5,
    type: "SELECT",
    question: "هل هناك نقص في الفواكه؟",
    order: 1,
    challengeData: { explanation: "لا يوجد نقص في الفاكهة" },
    challengeOptions: [
      { text: "صحيح", correct: false },
      { text: "خطأ", correct: true }
    ]
  },

  // Exercise 53 → SELECT
  {
    lessonId: 5,
    type: "SELECT",
    question: "كم عدد الأدوات؟",
    order: 2,
    challengeData: { explanation: "هناك 9  أدوات" },
    challengeOptions: [
      { text: "5", correct: false },
      { text: "4", correct: false },
      { text: "7", correct: false },
      { text: "9", correct: true }
    ]
  },

  // Exercise 54 → DRAG_DROP_MULTIPLE
  {
    lessonId: 5,
    type: "DRAG_DROP_MULTIPLE",
    question: "عدد الأقلام هو _، عدد المماح هو _، عدد مبار القلم هو _",
    order: 3,
    challengeData: {
      dropZones: [{ position: 1 }, { position: 2 }, { position: 3 }],
      options: [
        { value: "3" },
        { value: "2" },
        { value: "4" },
        { value: "1" },
        { value: "5" }
      ],
      correct: [
        { zone: 1, value: "2" },
        { zone: 2, value: "3" },
        { zone: 3, value: "4" }
      ]
    }
  },

  // Exercise 55 → SELECT
  {
    lessonId: 5,
    type: "SELECT",
    question: "أين يذهب هؤلاء الأطفال؟",
    order: 4,
    challengeData: { explanation: "هؤلاء الأطفال يذهبون إلى المنزل" },
    challengeOptions: [
      { text: "الملعب", correct: false },
      { text: "السينما", correct: false },
      { text: "المدرسة", correct: true }
    ]
  },

  // Exercise 56 → SELECT
  {
    lessonId: 5,
    type: "SELECT",
    question: "ماذا يستخدم الطلاب للذهاب إلى المدرسة؟",
    order: 5,
    challengeData: { explanation: "يستخدم الطلاب الحافلة للذهاب إلى المدرسة" },
    challengeOptions: [
      { text: "سيارة", correct: false },
      { text: "حافلة", correct: true },
      { text: "دراجة", correct: false },
      { text: "قطار", correct: false }
    ]
  },

  // Exercise 57 → SELECT
  {
    lessonId: 5,
    type: "SELECT",
    question: "أين يعيش هؤلاء الرجال؟",
    order: 6,
    challengeData: { explanation: "هؤلاء الرجال يعيشون في الصحراء" },
    challengeOptions: [
      { text: "مدينة", correct: false },
      { text: "صحراء", correct: true },
      { text: "ريف", correct: false }
    ]
  },

  // Exercise 58 → SELECT
  {
    lessonId: 5,
    type: "SELECT",
    question: "هل يستقرون في مكان واحد؟",
    order: 6,
    challengeData: { explanation: "لا، لأنهم بدو رحل" },
    challengeOptions: [
      { text: "نعم", correct: false },
      { text: "لا", correct: true }
    ]
  },

  // Exercise 59 → SELECT
  {
    lessonId: 5,
    type: "SELECT",
    question: "هل يمثل حالة للتنقل ؟",
    order: 7,
    challengeData: { explanation: "نعم، الجري هو وسيلة للتنقل" },
    challengeOptions: [
      { text: "نعم", correct: true },
      { text: "لا", correct: false }
    ]
  },

  // Exercise 60 → SELECT
  {
    lessonId: 5,
    type: "SELECT",
    question: "هل يمثل حالة للتنقل ؟",
    order: 8,
    challengeData: { explanation: "لا، الوقوف ليس وسيلة للتنقل" },
    challengeOptions: [
      { text: "نعم", correct: false },
      { text: "لا", correct: true }
    ]
  },

  // Exercise 61 → SELECT
  {
    lessonId: 5,
    type: "SELECT",
    question: "هل يمثل حالة للتنقل ؟",
    order: 9,
    challengeData: { explanation: "نعم، التسلق هو وسيلة للتنقل" },
    challengeOptions: [
      { text: "نعم", correct: true },
      { text: "لا", correct: false }
    ]
  },

  // Exercise 62 → SELECT
  {
    lessonId: 5,
    type: "SELECT",
    question: "هل يمثل حالة للتنقل ؟",
    order: 10,
    challengeData: { explanation: "نعم، ركوب الحافلة هو وسيلة للتنقل" },
    challengeOptions: [
      { text: "نعم", correct: true },
      { text: "لا", correct: false }
    ]
  },

  // Exercise 63 → MATCH
  {
    lessonId: 6,
    type: "MATCH",
    question: "طابق الأرقام",
    order: 1,
    challengeData: {
      left: [
        { value: "assets/images/1.png" },
        { value: "assets/images/2.png" },
        { value: "assets/images/3.png" },
        { value: "assets/images/4.png" }
      ],
      right: [
        { value: "assets/images/one.jpg" },
        { value: "assets/images/two.jpg" },
        { value: "assets/images/three.jpg" },
        { value: "assets/images/four.jpg" }
      ],
      pairs: [
        { left: "assets/images/1.png", right: "assets/images/one.jpg" },
        { left: "assets/images/2.png", right: "assets/images/two.jpg" },
        { left: "assets/images/3.png", right: "assets/images/three.jpg" },
        { left: "assets/images/4.png", right: "assets/images/four.jpg" }
      ]
    }
  },

  // Exercise 64 → SELECT
  {
    lessonId: 6,
    type: "SELECT",
    question: "كم عدد الكرات في العلبة",
    order: 2,
    challengeData: { explanation: "الرقم المناسب هو 4" },
    challengeOptions: [
      { text: "1", correct: false },
      { text: "2", correct: false },
      { text: "3", correct: false },
      { text: "4", correct: true }
    ]
  },

  // Exercise 65 → SELECT
  {
    lessonId: 6,
    type: "SELECT",
    question: "كم عدد الكرات في العلبة",
    order: 3,
    challengeData: { explanation: " الرقم المناسبه 2 " },
    challengeOptions: [
      { text: "1", correct: false },
      { text: "2", correct: true },
      { text: "3", correct: false },
      { text: "4", correct: false }
    ]
  },

  // Exercise 66 → SELECT
  {
    lessonId: 6,
    type: "SELECT",
    question: "كم عدد الكرات في العلبة",
    order: 4,
    challengeData: { explanation: "الرقم المناسب هو 0" },
    challengeOptions: [
      { text: "1", correct: false },
      { text: "2", correct: false },
      { text: "0", correct: true },
      { text: "4", correct: false }
    ]
  },

  // Exercise 67 → SELECT
  {
    lessonId: 6,
    type: "SELECT",
    question: "كم عدد الكرات في العلبة",
    order: 5,
    challengeData: { explanation: "الرقم المناسب هو 3" },
    challengeOptions: [
      { text: "1", correct: false },
      { text: "2", correct: false },
      { text: "3", correct: true },
      { text: "4", correct: false }
    ]
  },

  // Exercise 68 → SELECT
  {
    lessonId: 6,
    type: "SELECT",
    question: "كم عدد الكرات في العلبة",
    order: 6,
    challengeData: { explanation: "الرقم المناسب هو ١" },
    challengeOptions: [
      { text: "1", correct: true },
      { text: "2", correct: false },
      { text: "0", correct: false },
      { text: "4", correct: false }
    ]
  },

  // Exercise 69 → SELECT
  {
    lessonId: 6,
    type: "SELECT",
    question: "كم عدد الكرات في العلبة",
    order: 7,
    challengeData: { explanation: "الرقم المناسب هو ٥" },
    challengeOptions: [
      { text: "1", correct: false },
      { text: "2", correct: false },
      { text: "5", correct: true },
      { text: "4", correct: false }
    ]
  },

  // Exercise 70 → MATCH
  {
    lessonId: 6,
    type: "MATCH",
    question: "طابق الصور",
    order: 8,
    challengeData: {
      left: [
        { value: "assets/images/bball.png" },
        { value: "assets/images/njom.png" },
        { value: "assets/images/shape.png" },
        { value: "assets/images/pen.png" },
        { value: "assets/images/triang.png" }
      ],
      right: [
        { value: "assets/images/66.jpg" },
        { value: "assets/images/99.jpg" },
        { value: "assets/images/55.jpg" },
        { value: "assets/images/77.jpg" },
        { value: "assets/images/88.jpg" }
      ],
      pairs: [
        { left: "assets/images/bball.png", right: "assets/images/66.jpg" },
        { left: "assets/images/njom.png",  right: "assets/images/99.jpg" },
        { left: "assets/images/shape.png", right: "assets/images/55.jpg" },
        { left: "assets/images/pen.png",   right: "assets/images/77.jpg" },
        { left: "assets/images/triang.png",right: "assets/images/88.jpg" }
      ]
    }
  },

  // Exercise 71 → DRAG_GAME
  {
    lessonId: 6,
    type: "DRAG_GAME",
    question: "أكمل حتى 8",
    order: 9,
    explanation: "مطلوب: 8 دوائر",
    challengeData: {
      requiredShapes: { circle: 8 },
      initialShapes:  { circle: 2 }
    }
  },

  // Exercise 72 → DRAG_GAME
  {
    lessonId: 6,
    type: "DRAG_GAME",
    question: "أكمل حتى 7",
    order: 10,
    explanation: "مطلوب: 7 دوائر",
    challengeData: {
      requiredShapes: { circle: 7 },
      initialShapes:  { circle: 3 }
    }
  },

  // Exercise 73 → DRAG_GAME
  {
    lessonId: 6,
    type: "DRAG_GAME",
    question: "أكمل حتى 9",
    order: 11,
    explanation: "مطلوب:9  دوائر",
    challengeData: {
      requiredShapes: { circle: 9 },
      initialShapes:  { circle: 4 }
    }
  },

  // Exercise 74 → SELECT
  {
    lessonId: 7,
    type: "SELECT",
    question: "كم عدد الفرشات ؟",
    order: 1,
    challengeData: { explanation: "هناك 7 فرش" },
    challengeOptions: [
      { text: "6", correct: false },
      { text: "7", correct: true },
      { text: "8", correct: false },
      { text: "9", correct: false }
    ]
  },

  // Exercise 75 → SELECT
  {
    lessonId: 7,
    type: "SELECT",
    question: "كم عدد الكتاكيت ؟",
    order: 2,
    challengeData: { explanation: "هناك 9 الكتاكيت " },
    challengeOptions: [
      { text: "6", correct: false },
      { text: "7", correct: false },
      { text: "8", correct: false },
      { text: "9", correct: true }
    ]
  },

  // Exercise 76 → SELECT
  {
    lessonId: 7,
    type: "SELECT",
    question: "كم عدد النحل؟",
    order: 3,
    challengeData: { explanation: "هناك 8 نحلات" },
    challengeOptions: [
      { text: "6", correct: false },
      { text: "7", correct: false },
      { text: "8", correct: true },
      { text: "9", correct: false }
    ]
  },

  // Exercise 77 → SELECT
  {
    lessonId: 7,
    type: "SELECT",
    question: "كم عدد الدعسوقات؟",
    order: 4,
    challengeData: { explanation: "هناك 6 دعسوقات" },
    challengeOptions: [
      { text: "6", correct: true },
      { text: "7", correct: false },
      { text: "8", correct: false },
      { text: "9", correct: false }
    ]
  },

  // Exercise 78 → DRAG_DROP_MULTIPLE
  {
    lessonId: 7,
    type: "DRAG_DROP_MULTIPLE",
    question: "1, _, _, 4, _, _, 7, _, 9",
    order: 5,
    challengeData: {
      dropZones: [
        { position: 1 }, { position: 2 },
        { position: 3 }, { position: 4 },
        { position: 5 }
      ],
      options: [
        { value: "5" },
        { value: "2" },
        { value: "8" },
        { value: "3" },
        { value: "6" }
      ],
      correct: [
        { zone: 1, value: "2" },
        { zone: 2, value: "3" },
        { zone: 3, value: "5" },
        { zone: 4, value: "6" },
        { zone: 5, value: "8" }
      ]
    }
  },

  // Exercise 79 → SELECT
  {
    lessonId: 7,
    type: "SELECT",
    question: "وصف الأطفال الذين يجرون",
    order: 6,
    challengeData: { explanation: "الأطفال يركضون بخفة وحماس" },
    challengeOptions: [
      { text: "يركضون بخفة وحماس", correct: true },
      { text: "الأطفال لا يضحكون", correct: false },
      { text: "الأطفال محبطون", correct: false }
    ]
  },

  // Exercise 80 → SELECT
  {
    lessonId: 7,
    type: "SELECT",
    question: "هل يمكن للعداء المصاب أن يستمر في الجري؟",
    order: 7,
    challengeData: { explanation: "لا يمكن للعداء المصاب أن يستمر في الجري" },
    challengeOptions: [
      { text: "نعم", correct: false },
      { text: "لا", correct: true }
    ]
  },

  // Exercise 81 → SELECT
  {
    lessonId: 7,
    type: "SELECT",
    question: "الجري على ساق واحدة هو:",
    order: 8,
    challengeData: { explanation: "الجري على ساق واحدة أصعب" },
    challengeOptions: [
      { text: "أصعب", correct: true },
      { text: "أسهل", correct: false }
    ]
  },

  // Exercise 82 → SELECT
  {
    lessonId: 7,
    type: "SELECT",
    question: "أين ينحني الجسم؟",
    order: 9,
    challengeData: { explanation: "ينحني الجسم عند الركبة" },
    challengeOptions: [
      { text: "ركبة", correct: true },
      { text: "رقبة", correct: false },
      { text: "كوع", correct: false },
      { text: "الظهر", correct: false }
    ]
  },

  // Exercise 83 → SELECT
  {
    lessonId: 7,
    type: "SELECT",
    question: "أين ينحني الجسم؟",
    order: 10,
    challengeData: { explanation: "ينحني الجسم عند الظهر" },
    challengeOptions: [
      { text: "ركبة", correct: false },
      { text: "رقبة", correct: false },
      { text: "كوع", correct: false },
      { text: "الظهر", correct: true }
    ]
  },

  // Exercise 84 → SELECT
  {
    lessonId: 7,
    type: "SELECT",
    question: "أين ينحني الجسم؟",
    order: 11,
    challengeData: { explanation: "ينحني الجسم عند الكوع" },
    challengeOptions: [
      { text: "ركبة", correct: false },
      { text: "رقبة", correct: false },
      { text: "كوع", correct: true },
      { text: "الظهر", correct: false }
    ]
  },

  // Exercise 85 → SELECT
  {
    lessonId: 8,
    type: "SELECT",
    question: "كم عدد المثلثات فوق العشرة؟",
    order: 1,
    challengeData: { explanation: "هناك أربعة مثلثات فوق العشرة" },
    challengeOptions: [
      { text: "2", correct: false },
      { text: "3", correct: false },
      { text: "6", correct: true },
      { text: "5", correct: false }
    ]
  },

  // Exercise 86 → DRAG_GAME
  {
    lessonId: 8,
    type: "DRAG_GAME",
    question: "أكمل حتى 10",
    order: 2,
    explanation: "مطلوب: 10 مثلثات",
    challengeData: {
      requiredShapes: { triangle: 10 },
      initialShapes:  { triangle: 4 }
    }
  },

  // Exercise 87 → SELECT
  {
    lessonId: 8,
    type: "SELECT",
    question: "كم عدد الكرات فوق العشرة؟",
    order: 3,
    challengeData: { explanation: "هناك خمس كرات فوق العشرة" },
    challengeOptions: [
      { text: "6", correct: true },
      { text: "3", correct: false },
      { text: "4", correct: false },
      { text: "5", correct: false }
    ]
  },

  // Exercise 88 → DRAG_DROP_MULTIPLE
  {
    lessonId: 8,
    type: "DRAG_DROP_MULTIPLE",
    question: "عدد المربعات هو _, عدد الدوائر هو _, عدد المستطيلات هو _",
    order: 4,
    challengeData: {
      dropZones: [{ position: 1 }, { position: 2 }, { position: 3 }],
      options: [
        { value: "7" },
        { value: "4" },
        { value: "6" },
        { value: "8" },
        { value: "9" }
      ],
      correct: [
        { zone: 1, value: "6" },
        { zone: 2, value: "8" },
        { zone: 3, value: "4" }
      ]
    }
  },




  {
    lessonId: 8,
    type: "DRAG_DROP_MULTIPLE",
    question: "عدد المربعات هو _, عدد المثلثات هو _, عدد الدوائر هو _",
    order: 5,
    challengeData: {
      dropZones: [{ position: 1 }, { position: 2 }, { position: 3 }],
      options: [
        { value: "7" }, { value: "9" },
        { value: "5" }, { value: "8" },
        { value: "6" }
      ],
      correct: [
        { zone: 1, value: "8" },
        { zone: 2, value: "9" },
        { zone: 3, value: "5" }
      ]
    }
  },

  // Exercise 90 → DRAG_GAME
  {
    lessonId: 8,
    type: "DRAG_GAME",
    question: "أكمل حتى 8",
    order: 6,
    explanation: "مطلوب: 8 مثلثات",
    challengeData: {
      requiredShapes: { triangle: 8 },
      initialShapes:  { triangle: 0 }
    }
  },

  // Exercise 91 → DRAG_GAME
  {
    lessonId: 8,
    type: "DRAG_GAME",
    question: "أكمل حتى 6",
    order: 7,
    explanation: "مطلوب: 6 دوائر",
    challengeData: {
      requiredShapes: { circle: 6 },
      initialShapes:  { circle: 0 }
    }
  },

  // Exercise 92 → DRAG_GAME
  {
    lessonId: 8,
    type: "DRAG_GAME",
    question: "أكمل حتى 5",
    order: 8,
    explanation: "مطلوب: 5 مربعات",
    challengeData: {
      requiredShapes: { square: 5 },
      initialShapes:  { square: 0 }
    }
  },

  // Exercise 93 → SELECT
  {
    lessonId: 8,
    type: "SELECT",
    question: "ما هي الأرقام المفقودة في السلسلة؟",
    order: 9,
    challengeData: { explanation: "التسلسل الصحيح هو 1,2,4,7,10" },
    challengeOptions: [
      { text: "1,3,5,7,9",   correct: false },
      { text: "1,5,7,8,10",  correct: false },
      { text: "1,2,4,7,10",  correct: true }
    ]
  },

  // Exercise 94 → SELECT
  {
    lessonId: 9,
    type: "SELECT",
    question: "أين يلعب هؤلاء الأطفال؟",
    order: 1,
    challengeData: { explanation: "الأطفال يلعبون في الطريق" },
    challengeOptions: [
      { text: "في المدرسة",  correct: false },
      { text: "في الحديقة",  correct: false },
      { text: "في الطريق",   correct: true }
    ]
  },

  // Exercise 95 → SELECT
  {
    lessonId: 9,
    type: "SELECT",
    question: "هل هذا المكان مناسب للعب؟",
    order: 2,
    challengeData: { explanation: "لا، هذا المكان غير مناسب للعب" },
    challengeOptions: [
      { text: "نعم", correct: false },
      { text: "لا",  correct: true }
    ]
  },

  // Exercise 96 → DRAG_DROP_MULTIPLE
  {
    lessonId: 9,
    type: "DRAG_DROP_MULTIPLE",
    question: "عند الجري، استخدم _",
    order: 3,
    challengeData: {
      dropZones: [{ position: 1 }],
      options: [
        { value: "ساقي فقط" },
        { value: "ساقي وأعضاء أخرى" }
      ],
      correct: [
        { zone: 1, value: "ساقي وأعضاء أخرى" }
      ]
    }
  },

  // Exercise 97 → DRAG_DROP_MULTIPLE
  {
    lessonId: 9,
    type: "DRAG_DROP_MULTIPLE",
    question: " العباقرة الصغار على الساعة _",
    order: 4,
    challengeData: {
      dropZones: [{ position: 1 }, { position: 2 }, { position: 3 }],
      options: [
        { value: "7:00" }, { value: "8:00" },
        { value: "9:00" }, { value: "10:00" }
      ],
      correct: [
        { zone: 1, value: "8:00" },
        
      ]
    }
  },
  {
    lessonId: 9,
    type: "DRAG_DROP_MULTIPLE",
    question: "الرسوم المتحركة على الساعة _",
    order: 5,
    challengeData: {
      dropZones: [{ position: 1 }, { position: 2 }, { position: 3 }],
      options: [
        { value: "7:00" }, { value: "8:00" },
        { value: "9:00" }, { value: "10:00" }
      ],
      correct: [
        { zone: 1, value: "9:00" },
    
      ]
    }
  },
  {
    lessonId: 9,
    type: "DRAG_DROP_MULTIPLE",
    question: "المسابقات و الألغاز على الساعة _",
    order: 6,
    challengeData: {
      dropZones: [{ position: 1 }, { position: 2 }, { position: 3 }],
      options: [
        { value: "7:00" }, { value: "8:00" },
        { value: "9:00" }, { value: "10:00" }
      ],
      correct: [

        { zone: 1, value: "10:00" }
      ]
    }
  },

  // Exercise 98 → DRAG_DROP_MULTIPLE
  {
    lessonId: 9,
    type: "DRAG_DROP_MULTIPLE",
    explanation: "عدد البالونات الحمراء هو:",
    question: "_ + 3 = _",
    order: 7,
    challengeData: {
      dropZones: [{ position: 1 }, { position: 2 }, { position: 3 }],
      options: [
        { value: "5" }, { value: "9" },
        { value: "6" }, { value: "10" }
      ],
      correct: [
        { zone: 1, value: "6" },
        { zone: 2, value: "9" }
      ]
    }
  },

  // Exercise 99 → DRAG_DROP_MULTIPLE
  {
    lessonId: 9,
    type: "DRAG_DROP_MULTIPLE",
    question: "2 + _ =  _",
    explanation:"عدد البنات في القسم هو :",
    order: 8,
    challengeData: {
      dropZones: [{ position: 1 }, { position: 2 }, { position: 3 }],
      options: [
        { value: "0" }, { value: "6" },
        { value: "8" }, { value: "5" }
      ],
      correct: [
        { zone: 1, value: "6" },
        { zone: 2, value: "8" },
      ]
    }
  },

  // Exercise 100 → DRAG_DROP_MULTIPLE
  {
    lessonId: 9,
    type: "DRAG_DROP_MULTIPLE",
    question: "4 + _ = _",
    explanation:"عدد الأولاد الذين يمارسون السباحة هو :",
    order: 9,
    challengeData: {
      dropZones: [{ position: 1 }, { position: 2 }, { position: 3 }],
      options: [
        { value: "4" }, { value: "6" },
        { value: "0" }, { value: "5" }
      ],
      correct: [
       
        { zone: 1, value: "0" },
        { zone: 2, value: "4" }
      ]
    }
  },

  // Exercise 101 → DRAG_DROP_MULTIPLE
  {
    lessonId: 10,
    type: "DRAG_DROP_MULTIPLE",
    question: "يحمل الخضار في يده اليمنى _ و _ في يده اليسرى",
    order: 1,
    challengeData: {
      dropZones: [{ position: 1 }, { position: 2 }],
      options: [
        { value: "عنب" },
        { value: "موز" }
      ],
      correct: [
        { zone: 1, value: "عنب" },
        { zone: 2, value: "موز" }
      ]
    }
  },

  // Exercise 102 → DRAG_DROP_MULTIPLE
  {
    lessonId: 10,
    type: "DRAG_DROP_MULTIPLE",
    question: "القط على يمين الطفل هو القط _, والقط على يسار الطفل هو القط _",
    order: 2,
    challengeData: {
      dropZones: [{ position: 1 }, { position: 2 }],
      options: [
        { value: "أزرق" },
        { value: "أخضر" }
      ],
      correct: [
        { zone: 1, value: "أخضر" },
        { zone: 2, value: "أزرق" }
      ]
    }
  },

  // Exercise 103 → DRAG_DROP_MULTIPLE
  {
    lessonId: 10,
    type: "DRAG_DROP_MULTIPLE",
    question: "الضوء الأيمن للسيارة هو الضوء _, والضوء الأيسر للسيارة هو الضوء _",
    order: 3,
    challengeData: {
      dropZones: [{ position: 1 }, { position: 2 }],
      options: [
        { value: "أصفر" },
        { value: "أحمر" }
      ],
      correct: [
        { zone: 1, value: "أصفر" },
        { zone: 2, value: "أحمر" }
      ]
    }
  },

  // Exercise 104 → DRAG_DROP_MULTIPLE
  {
    lessonId: 10,
    type: "DRAG_DROP_MULTIPLE",
    question: "كرات أمين _ كرات رائد",
    order: 4,
    challengeData: {
      dropZones: [{ position: 1 }],
      options: [
        { value: "أكثر من" },
        { value: "أقل من" }
      ],
      correct: [
        { zone: 1, value: "أقل من" }
      ]
    }
  },

  // Exercise 105 → DRAG_DROP_MULTIPLE
  {
    lessonId: 10,
    type: "DRAG_DROP_MULTIPLE",
    question: "أمين لديه _ كرات، رائد لديه _ كرات",
    order: 5,
    challengeData: {
      dropZones: [{ position: 1 }, { position: 2 }],
      options: [
        { value: "سبعة" },
        { value: "احدعشر" },
        { value: "تسعة" },
        { value: "ستة" }
      ],
      correct: [
        { zone: 1, value: "احدعشر" },
        { zone: 2, value: "ستة" }
      ]
    }
  },

  // Exercise 106 → MATCH
  {
    lessonId: 10,
    type: "MATCH",
    question: "طابق الصور",
    order: 6,
    challengeData: {
      left: [
        { value: "assets/images/namlo.png" },
        { value: "assets/images/djag.png" },
        { value: "assets/images/jcp.png" }
      ],
      right: [
        { value: "assets/images/99.jpg" },
        { value: "assets/images/88.jpg" },
        { value: "assets/images/10.png" }
      ],
      pairs: [
        { left: "assets/images/namlo.png", right: "assets/images/99.jpg" },
        { left: "assets/images/djag.png",  right: "assets/images/88.jpg" },
        { left: "assets/images/jcp.png",   right: "assets/images/10.png" }
      ]
    }
  },

  // Exercise 107 → DRAG_DROP_MULTIPLE
  {
    lessonId: 10,
    type: "DRAG_DROP_MULTIPLE",
    question: "1:_ 2:_ 3:_ 4:_ 5:أزرق",
    order: 7,
    challengeData: {
      dropZones: [
        { position: 1 }, { position: 2 },
        { position: 3 }, { position: 4 }
      ],
      options: [
        { value: "أخضر" },
        { value: "أحمر" },
        { value: "بنفسجي" },
        { value: "أصفر" }
      ],
      correct: [
        { zone: 1, value: "أحمر" },
        { zone: 2, value: "أصفر" },
        { zone: 3, value: "بنفسجي" },
        { zone: 4, value: "أخضر" }
      ]
    }
  },

  // Exercise 108 → DRAG_DROP_MULTIPLE
  {
    lessonId: 10,
    type: "DRAG_DROP_MULTIPLE",
    question: "هذه الفتاة تأكل _ و فواكه",
    order: 8,
    challengeData: {
      dropZones: [{ position: 1 }],
      options: [
        { value: "خضروات" },
        { value: "لحوم" },
        { value: "حلويات" }
      ],
      correct: [
        { zone: 1, value: "خضروات" },
        
      ]
    }
  },

  // Exercise 109 → DRAG_DROP_MULTIPLE
  {
    lessonId: 10,
    type: "DRAG_DROP_MULTIPLE",
    question: "سوء التغذية _ الجسم",
    order: 9,
    challengeData: {
      dropZones: [{ position: 1 }],
      options: [
        { value: "يقوي" },
        { value: "يضعف" }
      ],
      correct: [
        { zone: 1, value: "يضعف" }
      ]
    }
  },

  // Exercise 110 → DRAG_DROP_MULTIPLE
  {
    lessonId: 10,
    type: "DRAG_DROP_MULTIPLE",
    question: "أسنان الطفل متسوسة لأنه يأكل _",
    order: 10,
    challengeData: {
      dropZones: [{ position: 1 }],
      options: [
        { value: "خضروات" },
        { value: "لحوم" },
        { value: "حلويات" }
      ],
      correct: [
        { zone: 1, value: "حلويات" }
      ]
    }
  },

  // Exercise 111 → SELECT
  {
    lessonId: 10,
    type: "SELECT",
    question: "هل يجب أن نأكل الكثير من هذه الأطعمة؟",
    order: 11,
    challengeData: { explanation: "يجب أن تأكل الكثير من الخضروات لأنها مفيدة للجسم" },
    challengeOptions: [
      { text: "نعم",       correct: true },
      { text: "لا",  correct: false }
    ]
  },

  // Exercise 112 → SELECT
  {
    lessonId: 10,
    type: "SELECT",
    question: "هل يجب أن نأكل الكثير من هذه الأطعمة؟",
    order: 12,
    challengeData: { explanation: "يجب ألا تأكل الكثير من الحلويات لأنها ضارة بالجسم" },
    challengeOptions: [
      { text: "نعم",       correct: false },
      { text: "لا",  correct: true }
    ]
  },

  // Exercise 113 → SELECT
  {
    lessonId: 10,
    type: "SELECT",
    question: "هل يجب أن نأكل الكثير من هذه الأطعمة؟",
    order: 13,
    challengeData: { explanation: "يجب أن تأكل الكثير من الفواكه لأنها مفيدة للجسم" },
    challengeOptions: [
      { text: "نعم",       correct: true },
      { text: "لا",  correct: false }
    ]
  },

  // Exercise 114 → DRAG_DROP_MULTIPLE
  {
    lessonId: 11,
    type: "DRAG_DROP_MULTIPLE",
    question: "_ , _ , _ , _",
    order: 1,
    challengeData: {
      dropZones: [
        { position: 1 }, { position: 2 },
        { position: 3 }, { position: 4 },
        { position: 5 }
      ],
      options: [
        { value: "1" },
        { value: "2" },
        { value: "3" },
        { value: "4" },
        { value: "5" }
      ],
      correct: [
        { zone: 1, value: "3" },
        { zone: 2, value: "1" },
        { zone: 3, value: "4" },
        { zone: 4, value: "2" }
      ]
    }
  },

  // Exercise 115 → SELECT
  {
    lessonId: 11,
    type: "SELECT",
    question: "الشريط الأزرق",
    order: 2,
    challengeData: { explanation: "الشريط الأزرق أقصر من الشريط الوردي" },
    challengeOptions: [
      { text: "أطول من الشريط الوردي",    correct: false },
      { text: "أقصر من الشريط الوردي",    correct: true }
    ]
  },

  // Exercise 116 → SELECT
  {
    lessonId: 11,
    type: "SELECT",
    question: "الشريط البنفسجي",
    order: 3,
    challengeData: { explanation: "الشريط البنفسجي أطول من الشريط الأخضر" },
    challengeOptions: [
      { text: "أطول من الشريط الأخضر",    correct: true },
      { text: "أقصر من الشريط الأخضر",    correct: false }
    ]
  },

  // // Exercise 117 → SELECT
  {
    lessonId: 11,
    type: "SELECT",
    question: "الشريط البني",
    order: 4,
    challengeData: { explanation: "الشريط البني أطول من الشريط الأحمر" },
    challengeOptions: [
      { text: "أطول من الشريط الأحمر",    correct: true },
      { text: "أقصر من الشريط الأحمر",    correct: false }
    ]
  },

  // // Exercise 118 → DRAG_DROP_MULTIPLE
  {
    lessonId: 11,
    type: "DRAG_DROP_MULTIPLE",
       explanation:"ليلى لديها 4 حلويات أعطت واحدة لأخيها ",
    question: "أصبح عند ليلى _ حلويات",
    order: 5,
    challengeData: {
      dropZones: [{ position: 1 }],
      options: [
        { value: "اثنان" },
        { value: "واحد" },
        { value: "ثلاثة" }
      ],
      correct: [
        { zone: 1, value: "ثلاثة" }
      ]
    }
  },

  // // Exercise 119 → DRAG_DROP_MULTIPLE
  {
    lessonId: 11,
    type: "DRAG_DROP_MULTIPLE",
    question: "أمين لديه _ كرات متبقية",
  explanation: "أمين لديه 7 كرات  أعطى 3 كرات لأخيه",
    order: 6,
    challengeData: {
      dropZones: [{ position: 1 }],
      options: [
        { value: "خمسة" },
        { value: "أربعة" },
        { value: "ستة" }
      ],
      correct: [
        { zone: 1, value: "أربعة" }
      ]
    }
  },

  // Exercise 120 → DRAG_DROP_MULTIPLE
  {
    lessonId: 11,
    type: "DRAG_DROP_MULTIPLE",
    explanation: "  هناك 5 كرات صوف في السلة أضافت سيرين 4 كرات أخرى" ,
    question: "أصبحت _ كرات صوف في السلة",
    order: 7,
    challengeData: {
      dropZones: [{ position: 1 }],
      options: [
        { value: "ثمانية" },
        { value: "تسعة" },
        { value: "عشرة" }
      ],
      correct: [
        { zone: 1, value: "تسعة" }
      ]
    }
  },

  // Exercise 121 → DRAG_GAME
  {
    lessonId: 11,
    type: "DRAG_GAME",
    question: "هناك 6 بيضات في الصندوق. أخذ أمين 4 بيضات. كم بيضة بقيت؟",
    order: 8,
    explanation: "مطلوب: 2 بيضة",
    challengeData: {
      requiredShapes: { eggs: 2 },
      initialShapes:  { eggs: 0 }
    }
  },

  // Exercise 122 → DRAG_DROP_MULTIPLE
  {
    lessonId: 11,
    type: "DRAG_DROP_MULTIPLE",
    question: "عدد الورود الحمراء هو _, وعدد الورود البيضاء هو _",
    order: 9,
    challengeData: {
      dropZones: [{ position: 1 }, { position: 2 }],
      options: [
        { value: "ستة" },
        { value: "اثنان" },
        { value: "أربعة" }
      ],
      correct: [
        { zone: 1, value: "أربعة" },
        { zone: 2, value: "اثنان" }
      ]
    }
  },

  // Exercise 123 → DRAG_DROP_MULTIPLE
  {
    lessonId: 11,
    type: "DRAG_DROP_MULTIPLE",
    question: "4 + 2 = _",
    order: 10,
    challengeData: {
      dropZones: [{ position: 1 }],
      options: [
        { value: "ستة" },
        { value: "سبعة" },
        { value: "خمسة" }
      ],
      correct: [
        { zone: 1, value: "ستة" }
      ]
    }
  },

  // Exercise 124 → DRAG_DROP_MULTIPLE
  {
    lessonId: 11,
    type: "DRAG_DROP_MULTIPLE",
    question: "4 + _ = _",
    order: 11,
    challengeData: {
      dropZones: [
        { position: 1 }, { position: 2 },
   
      ],
      options: [
        { value: "سبعة" },
        { value: "خمسة" },
        { value: "أربعة" },
        { value: "ثلاثة" }
      ],
      correct: [
       
        { zone: 1, value: "ثلاثة" },
        { zone: 2, value: "سبعة" }
      ]
    }
  },

  // // Exercise 125 → DRAG_DROP_MULTIPLE
  // {
  //   lessonId: 11,
  //   type: "DRAG_DROP_MULTIPLE",
  //   question: "3 + 1 = _, 3 + 3 = _, 2 + 3 = _, 1 + 2 = _, 5 + 3 = _, 4 + 5 = _, 5 + 2 = _, 6 + 4 = _",
  //   order: 12,
  //   challengeData: {
  //     dropZones: Array.from({ length: 8 }, (_, i) => ({ position: i+1 })),
  //     options: [
  //       { value: "7" }, { value: "10" }, { value: "5" },
  //       { value: "6" }, { value: "3" },  { value: "1"  },
  //       { value: "4" }, { value: "9" }
  //     ],
  //     correct: [
  //       { zone: 1, value: "4" }, { zone: 2, value: "6" },
  //       { zone: 3, value: "5" }, { zone: 4, value: "3" },
  //       { zone: 5, value: "8" }, { zone: 6, value: "9" },
  //       { zone: 7, value: "7" }, { zone: 8, value: "10" }
  //     ]
  //   }
  // },

  // Exercise 126 → SELECT
  {
    lessonId: 12,
    type: "SELECT",
    question: "لدينا 7 جوز على الطبق. أخذت ليلى 3 جوز. كم تبقى؟",
    order: 1,
    challengeData: { explanation: "لدينا 4 جوز متبقية" },
    challengeOptions: [
      { text: "ثلاثة", correct: false },
      { text: "خمسة",   correct: false },
      { text: "أربعة",  correct: true }
    ]
  },

  // Exercise 127 → DRAG_GAME
  {
    lessonId: 12,
    type: "DRAG_GAME",
    question: "لدينا 7 جوز على الطبق. أخذت ليلى 2 جوز. كم تبقى؟",
    order: 2,
    explanation: "مطلوب: 5 جوز",
    challengeData: {
      requiredShapes: { wal: 5 },
      initialShapes:  { wal: 0 }
    }
  },

  // Exercise 128 → SELECT
  {
    lessonId: 12,
    type: "SELECT",
    question: "اختر الإجابة الصحيحة",
    order: 3,
    challengeOptions: [
      { text: "6 - 2 = 4", correct: false },
      { text: "5 - 3 = 2", correct: true  },
      { text: "6 - 5 = 1", correct: false }
    ]
  },

  // Exercise 129 → DRAG_DROP_MULTIPLE
  {
    lessonId: 12,
    type: "DRAG_DROP_MULTIPLE",
    question: "7 - 4 = _",
    order: 4,
    challengeData: {
      dropZones: [{ position: 1 }],
      options: [
        { value: "2" },
        { value: "7" },
        { value: "5" },
        { value: "4" },
        { value: "3" }
      ],
      correct: [
        { zone: 1, value: "3" }
      ]
    }
  },


  {
    lessonId: 12,
    type: "DRAG_DROP_MULTIPLE",
    question: "8 - 2 = _",
    order: 5,
    challengeData: {
      dropZones: [{ position: 1 }],
      options: [
        { value: "6" }, { value: "7" },
        { value: "5" }, { value: "4" },
      
      ],
      correct: [{ zone: 1, value: "6" }]
    }
  },

  // 131 → DRAG_DROP_MULTIPLE
  {
    lessonId: 12,
    type: "DRAG_DROP_MULTIPLE",
    question: "_ + _ = 10",
    order: 6,
    challengeData: {
      dropZones: [{ position: 1 }, { position: 2 }],
      options: [
        { value: "6" }, { value: "7" },
        { value: "5" }, { value: "4" },
        { value: "3" }
      ],
      correct: [
        { zone: 1, value: "5" },
        { zone: 2, value: "5" }
      ]
    }
  },

  // 132 → DRAG_DROP_MULTIPLE
  {
    lessonId: 12,
    type: "DRAG_DROP_MULTIPLE",
    question: "_ + 6 = _",
    order: 7,
    challengeData: {
      dropZones: [{ position: 1 }, { position: 2 }],
      options: [
        { value: "6" }, { value: "7" },
        { value: "10" }, { value: "4" },
        
      ],
      correct: [
        { zone: 1, value: "4" },
        { zone: 2, value: "10" }
      ]
    }
  },

  // 133 → DRAG_DROP_MULTIPLE
  {
    lessonId: 12,
    type: "DRAG_DROP_MULTIPLE",
    question: "3 + _ = _",
    order: 8,
    challengeData: {
      dropZones: [{ position: 1 }, { position: 2 }],
      options: [
        { value: "6" }, { value: "7" },
        { value: "4" },
        { value: "10" }
      ],
      correct: [
        { zone: 1, value: "7" },
        { zone: 2, value: "10" }
      ]
    }
  },

  // 134 → DRAG_DROP_MULTIPLE
  {
    lessonId: 12,
    type: "DRAG_DROP_MULTIPLE",
    question: "_ + 2 = _",
    order: 9,
    challengeData: {
      dropZones: [{ position: 1 }, { position: 2 }],
      options: [
        { value: "6" }, { value: "7" },
        { value: "5" }, { value: "2" },
        
      ],
      correct: [
        { zone: 1, value: "5" },
        
        { zone: 2, value: "7" }
      ]
    }
  },

  // 135 → DRAG_DROP_MULTIPLE
  {
    lessonId: 12,
    type: "DRAG_DROP_MULTIPLE",
    question: "_ + 6 = _",
    order: 10,
    challengeData: {
      dropZones: [{ position: 1 }, { position: 2 }],
      options: [
        { value: "6" },
        { value: "5" }, { value: "9" },
        { value: "3" }
      ],
      correct: [
        { zone: 2, value: "6" },
        { zone: 1, value: "3" },
       
      ]
    }
  },

  // 136 → DRAG_DROP_MULTIPLE
  {
    lessonId: 12,
    type: "DRAG_DROP_MULTIPLE",
    question: "_ + 4 = _",
    order: 11,
    challengeData: {
      dropZones: [{ position: 1 }, { position: 2 }],
      options: [
        { value: "6" },
        { value: "10" }, { value: "9" },
        { value: "4" }
      ],
      correct: [
        { zone: 1, value: "6" },
        
        { zone: 2, value: "10" }
      ]
    }
  },

  // 137 → DRAG_DROP_MULTIPLE
  {
    lessonId: 12,
    type: "DRAG_DROP_MULTIPLE",
    question: "_ + _ = _",
    order: 12,
    challengeData: {
      dropZones: [{ position: 1 }, { position: 2 }, { position: 3 }],
      options: [
        { value: "5" }, { value: "5" },
        { value: "10" }, { value: "9" },
        { value: "4" }
      ],
      correct: [
        { zone: 1, value: "5" },
        { zone: 2, value: "5" },
        { zone: 3, value: "10" }
      ]
    }
  },

  // // 138 → DRAG_DROP_MULTIPLE
  // {
  //   lessonId: 12,
  //   type: "DRAG_DROP_MULTIPLE",
  //   question: "_ + 2 = 8, _ + 3 = 8, _ + 5 = 7, _ + 3 = 7, _ + 5 = 6, _ + 3 = 6, _ + 4 = 8, _ + 1 = 10",
  //   order: 13,
  //   challengeData: {
  //     dropZones: Array.from({ length: 8 }, (_, i) => ({ position: i + 1 })),
  //     options: [
  //       { value: "3" }, { value: "9" },
  //       { value: "5" }, { value: "6" },
  //       { value: "1" }, { value: "4" },
  //       { value: "2" }
  //     ],
  //     correct: [
  //       { zone: 1, value: "6" },
  //       { zone: 2, value: "5" },
  //       { zone: 3, value: "2" },
  //       { zone: 4, value: "4" },
  //       { zone: 5, value: "1" },
  //       { zone: 6, value: "3" },
  //       { zone: 7, value: "4" },
  //       { zone: 8, value: "9" }
  //     ]
  //   }
  // },

  // 139 → MATCH with text
  // {
  //   lessonId: 13,
  //   type: "MATCH",
  //   question: "طابق العمليات",
  //   order: 1,
  //   challengeData: {
  //     left: [
  //       { value: "5 + 2" },
  //       { value: "3 + 3" },
  //       { value: "3 + 4" },
  //       { value: "2 + 6" },
  //       { value: "3 + 5" },
  //       { value: "4 + 4" },
  //       { value: "2 + 4" },
  //       { value: "6 + 1" }
  //     ],
  //     right: [
  //       { value: "7" },
  //       { value: "6" },
  //       { value: "7" },
  //       { value: "8" },
  //       { value: "8" },
  //       { value: "8" },
  //       { value: "6" },
  //       { value: "7" }
  //     ],
  //     pairs: [
  //       { left: "5 + 2", right: "7" },
  //       { left: "3 + 3", right: "6" },
  //       { left: "3 + 4", right: "7" },
  //       { left: "2 + 6", right: "8" },
  //       { left: "3 + 5", right: "8" },
  //       { left: "4 + 4", right: "8" },
  //       { left: "2 + 4", right: "6" },
  //       { left: "6 + 1", right: "7" }
  //     ]
  //   }
  // },

  // // 140 → MATCH
  // {
  //   lessonId: 140,
  //   type: "MATCH",
  //   question: "طابق معدات الحماية",
  //   order: 1,
  //   challengeData: {
  //     left: [
  //       { value: "assets/images/eye.png" },
  //       { value: "assets/images/5.png" },
  //       { value: "assets/images/ear.png" }
  //     ],
  //     right: [
  //       { value: "assets/images/safetyglasses.jpg" },
  //       { value: "assets/images/gloves.jpg" },
  //       { value: "assets/images/headphones.jpg" }
  //     ],
  //     pairs: [
  //       { left: "assets/images/eye.png", right: "assets/images/safetyglasses.jpg" },
  //       { left: "assets/images/5.png",    right: "assets/images/gloves.jpg" },
  //       { left: "assets/images/ear.png",  right: "assets/images/headphones.jpg" }
  //     ]
  //   }
  // },

  // // 141 → DRAG_DROP_MULTIPLE
  // {
  //   lessonId: 141,
  //   type: "DRAG_DROP_MULTIPLE",
  //   question: "🦋🦋🦋🦋🦋🦋🦋🦋🦋 = _, 🐌🐌🐌🐌🐌🐌🐌🐌 = _, 🐺🐺🐺🐺🐺🐺🐺🐺🐺🐺 = _",
  //   order: 1,
  //   challengeData: {
  //     dropZones: [{ position: 1 }, { position: 2 }, { position: 3 }],
  //     options: [
  //       { value: "ستة" }, { value: "سبعة" },
  //       { value: "عشرة" }, { value: "تسعة" },
  //       { value: "ثمانية" }
  //     ],
  //     correct: [
  //       { zone: 1, value: "تسعة" },
  //       { zone: 2, value: "ثمانية" },
  //       { zone: 3, value: "عشرة" }
  //     ]
  //   }
  // },

  // // 142 → DRAG_GAME
  // {
  //   lessonId: 142,
  //   type: "DRAG_GAME",
  //   question: "أكمل حتى ٧",
  //   order: 1,
  //   explanation: "مطلوب: ٧ بيضة",
  //   challengeData: {
  //     requiredShapes: { eggs: 7 },
  //     initialShapes:  { eggs: 3 }
  //   }
  // },

  // // 143 → DRAG_GAME
  // {
  //   lessonId: 143,
  //   type: "DRAG_GAME",
  //   question: "أكمل حتى ٩",
  //   order: 1,
  //   explanation: "مطلوب: ٩ جوز",
  //   challengeData: {
  //     requiredShapes: { wal: 9 },
  //     initialShapes:  { wal: 2 }
  //   }
  // },

  // // 144 → DRAG_DROP_MULTIPLE
  // {
  //   lessonId: 144,
  //   type: "DRAG_DROP_MULTIPLE",
  //   question: "9, _, _, _, 5, _, _, _, _",
  //   order: 1,
  //   challengeData: {
  //     dropZones: Array.from({ length: 7 }, (_, i) => ({ position: i + 1 })),
  //     options: [
  //       { value: "four" }, { value: "two" }, { value: "eight" },
  //       { value: "three" }, { value: "six" }, { value: "seven" },
  //       { value: "one" }
  //     ],
  //     correct: [
  //       { zone: 1, value: "eight" },
  //       { zone: 2, value: "seven" },
  //       { zone: 3, value: "six" },
  //       { zone: 4, value: "four" },
  //       { zone: 5, value: "three" },
  //       { zone: 6, value: "two" },
  //       { zone: 7, value: "one" }
  //     ]
  //   }
  // },

  // // 145 → SELECT
  // {
  //   lessonId: 145,
  //   type: "SELECT",
  //   question: "ما هي أكبر مجموعة؟",
  //   order: 1,
  //   challengeData: { explanation: "أكبر مجموعة هي القطارات" },
  //   challengeOptions: [
  //     { text: "شاحنات", correct: false },
  //     { text: "قطارات", correct: true  }
  //   ]
  // },

  // // 146 → DRAG_DROP_MULTIPLE
  // {
  //   lessonId: 146,
  //   type: "DRAG_DROP_MULTIPLE",
  //   question: "الفتاة _ الكرسي، الطفل _ الكرسي",
  //   order: 1,
  //   challengeData: {
  //     dropZones: [{ position: 1 }, { position: 2 }],
  //     options: [
  //       { value: "خلف" },
  //       { value: "أمام" }
  //     ],
  //     correct: [
  //       { zone: 1, value: "أمام" },
  //       { zone: 2, value: "خلف" }
  //     ]
  //   }
  // },

  // // 147 → DRAG_DROP_MULTIPLE
  // {
  //   lessonId: 147,
  //   type: "DRAG_DROP_MULTIPLE",
  //   question: "الجرادة _ الفراشة والنحلة",
  //   order: 1,
  //   challengeData: {
  //     dropZones: [{ position: 1 }],
  //     options: [
  //       { value: "خلف" },
  //       { value: "أمام" },
  //       { value: "بين" }
  //     ],
  //     correct: [{ zone: 1, value: "بين" }]
  //   }
  // },

  // // 148 → DRAG_DROP_MULTIPLE
  // {
  //   lessonId: 148,
  //   type: "DRAG_DROP_MULTIPLE",
  //   question: "١، _, _, ٤، _, _, _, _, _, ١٠",
  //   order: 1,
  //   challengeData: {
  //     dropZones: Array.from({ length: 7 }, (_, i) => ({ position: i + 1 })),
  //     options: [
  //       { value: "خمسة" }, { value: "اثنان" },
  //       { value: "ثمانية" }, { value: "ثلاثة" },
  //       { value: "ستة" }, { value: "سبعة" },
  //       { value: "تسعة" }
  //     ],
  //     correct: [
  //       { zone: 1, value: "اثنان" },
  //       { zone: 2, value: "ثلاثة" },
  //       { zone: 3, value: "خمسة" },
  //       { zone: 4, value: "ستة" },
  //       { zone: 5, value: "سبعة" },
  //       { zone: 6, value: "ثمانية" },
  //       { zone: 7, value: "تسعة" }
  //     ]
  //   }
  // },

  // // 149 → SELECT
  // {
  //   lessonId: 149,
  //   type: "SELECT",
  //   question: "في السنة هناك",
  //   order: 1,
  //   challengeData: { explanation: "هناك أربعة فصول في السنة" },
  //   challengeOptions: [
  //     { text: "ثلاثة فصول", correct: false },
  //     { text: "أربعة فصول", correct: true  },
  //     { text: "خمسة فصول", correct: false }
  //   ]
  // },

  // // 150 → SELECT
  // {
  //   lessonId: 150,
  //   type: "SELECT",
  //   question: "يتم بيع المياه المعدنية في مجموعات من",
  //   order: 1,
  //   challengeData: { explanation: "يتم بيع المياه المعدنية في مجموعات من ست زجاجات" },
  //   challengeOptions: [
  //     { text: "ست زجاجات",      correct: true },
  //     { text: "خمس زجاجات",     correct: false },
  //     { text: "سبع زجاجات",     correct: false }
  //   ]
  // },

  // // 151 → SELECT
  // {
  //   lessonId: 151,
  //   type: "SELECT",
  //   question: "عدد الكتاكيت هو:",
  //   order: 1,
  //   challengeData: { explanation: "عدد الكتاكيت هو ستة" },
  //   challengeOptions: [
  //     { text: "خمسة", correct: false },
  //     { text: "سبعة", correct: false },
  //     { text: "ستة", correct: true  }
  //   ]
  // },

  // // 152 → DRAG_DROP_MULTIPLE
  // {
  //   lessonId: 152,
  //   type: "DRAG_DROP_MULTIPLE",
  //   question: "السلحفاة قطعت _ وحدات. الحلزون قطع _ وحدات",
  //   order: 1,
  //   challengeData: {
  //     dropZones: [{ position: 1 }, { position: 2 }],
  //     options: [
  //       { value: "أحد عشر" },
  //       { value: "تسعة" },
  //       { value: "عشرة" },
  //       { value: "اثنا عشر" }
  //     ],
  //     correct: [
  //       { zone: 1, value: "عشرة" },
  //       { zone: 2, value: "أحد عشر" }
  //     ]
  //   }
  // },

  // // 153 → SELECT
  // {
  //   lessonId: 153,
  //   type: "SELECT",
  //   question: "أي مسار أطول؟",
  //   order: 1,
  //   challengeData: { explanation: "المسار الأطول هو الحلزون" },
  //   challengeOptions: [
  //     { text: "سلاحف", correct: false },
  //     { text: "حلزون", correct: true  }
  //   ]
  // },

  // // 154 → DRAG_DROP_MULTIPLE
  // {
  //   lessonId: 154,
  //   type: "DRAG_DROP_MULTIPLE",
  //   question: "طول الشريط الأخضر _ وحدات. طول الشريط الأصفر _ وحدات. طول الشريط البنفسجي _ وحدات",
  //   order: 1,
  //   challengeData: {
  //     dropZones: [{ position: 1 }, { position: 2 }, { position: 3 }],
  //     options: [
  //       { value: "ستة" },
  //       { value: "أربعة" },
  //       { value: "ثلاثة" },
  //       { value: "خمسة" }
  //     ],
  //     correct: [
  //       { zone: 1, value: "ثلاثة" },
  //       { zone: 2, value: "أربعة" },
  //       { zone: 3, value: "ستة" }
  //     ]
  //   }
  // },

  // // 155 → DRAG_DROP_MULTIPLE
  // {
  //   lessonId: 155,
  //   type: "DRAG_DROP_MULTIPLE",
  //   question: "يتعرج _ المخاريط. يقفز _ المقعد. مر _ العارضة. يقفز _ كل حلقة",
  //   order: 1,
  //   challengeData: {
  //     dropZones: [{ position: 1 }, { position: 2 }, { position: 3 }, { position: 4 }],
  //     options: [
  //       { value: "تحت" },
  //       { value: "بين" },
  //       { value: "في" },
  //       { value: "فوق" }
  //     ],
  //     correct: [
  //       { zone: 1, value: "بين" },
  //       { zone: 2, value: "فوق" },
  //       { zone: 3, value: "تحت" },
  //       { zone: 4, value: "في" }
  //     ]
  //   }
  // },

  // // 156 → SELECT
  // {
  //   lessonId: 156,
  //   type: "SELECT",
  //   question: "هل يمكن للطفل البقاء في هذه الحالة لفترة طويلة؟",
  //   order: 1,
  //   challengeData: { explanation: "لا يمكن للطفل البقاء في هذه الحالة لفترة طويلة" },
  //   challengeOptions: [
  //     { text: "نعم", correct: false },
  //     { text: "لا",  correct: true  }
  //   ]
  // },

  // // 157 → SELECT
  // {
  //   lessonId: 157,
  //   type: "SELECT",
  //   question: "الهواء موجود في:",
  //   order: 1,
  //   challengeData: { explanation: "الهواء موجود في كل مكان" },
  //   challengeOptions: [
  //     { text: "الساحة فقط", correct: false },
  //     { text: "في كل مكان", correct: true  }
  //   ]
  // },

  // // 158 → SELECT
  // {
  //   lessonId: 158,
  //   type: "SELECT",
  //   question: "اختر الإجابة الصحيحة:",
  //   order: 1,
  //   challengeData: { explanation: "هناك خطر في هذا الموقف" },
  //   challengeOptions: [
  //     { text: "لا يوجد خطر",  correct: false },
  //     { text: "هناك خطر",    correct: true  }
  //   ]
  // },

  // // 159 → SELECT
  // {
  //   lessonId: 159,
  //   type: "SELECT",
  //   question: "اختر الإجابة الصحيحة:",
  //   order: 1,
  //   challengeData: { explanation: "هناك خطر في هذا الموقف" },
  //   challengeOptions: [
  //     { text: "لا يوجد خطر", correct: false },
  //     { text: "هناك خطر",   correct: true  }
  //   ]
  // },

  // // 160 → SELECT
  // {
  //   lessonId: 160,
  //   type: "SELECT",
  //   question: "كم عدد الحيوانات في المزرعة؟",
  //   order: 1,
  //   challengeData: { explanation: "هناك ١٣ حيوانًا في المزرعة" },
  //   challengeOptions: [
  //     { text: "١١", correct: false },
  //     { text: "١٢", correct: false },
  //     { text: "١٣", correct: true  },
  //     { text: "١٤", correct: false }
  //   ]
  // },

  // // 161 → DRAG_DROP_MULTIPLE
  // {
  //   lessonId: 161,
  //   type: "DRAG_DROP_MULTIPLE",
  //   question: "عدد الأبقار: _. عدد الخراف: _. عدد الأرانب: _. عدد الدجاج: _",
  //   order: 1,
  //   challengeData: {
  //     dropZones: [{ position: 1 }, { position: 2 }, { position: 3 }, { position: 4 }],
  //     options: [
  //       { value: "٥" }, { value: "١" },
  //       { value: "٢" }, { value: "٤" }
  //     ],
  //     correct: [
  //       { zone: 1, value: "٢" },
  //       { zone: 2, value: "٥" },
  //       { zone: 3, value: "١" },
  //       { zone: 4, value: "٥" }
  //     ]
  //   }
  // },

  // // 162 → DRAG_DROP_MULTIPLE
  // {
  //   lessonId: 162,
  //   type: "DRAG_DROP_MULTIPLE",
  //   question: "عدد المقصات: _. عدد المساطر: _. إجمالي الأقلام: _. إجمالي الأدوات: _",
  //   order: 1,
  //   challengeData: {
  //     dropZones: [{ position: 1 }, { position: 2 }, { position: 3 }, { position: 4 }],
  //     options: [
  //       { value: "٣" }, { value: "١٥" },
  //       { value: "٢٢" }, { value: "٤" }
  //     ],
  //     correct: [
  //       { zone: 1, value: "٤" },
  //       { zone: 2, value: "٣" },
  //       { zone: 3, value: "١٥" },
  //       { zone: 4, value: "٢٢" }
  //     ]
  //   }
  // },

  // // 163 → DRAG_DROP_MULTIPLE
  // {
  //   lessonId: 163,
  //   type: "DRAG_DROP_MULTIPLE",
  //   question: "عدد الطلاب الحاضرين من السنة الأولى: _. عدد طلاب السنة الثانية الذين يتناولون الغداء: _",
  //   order: 1,
  //   challengeData: {
  //     dropZones: [{ position: 1 }, { position: 2 }],
  //     options: [
  //       { value: "٣٥" }, { value: "٣٢" },
  //       { value: "٢١" }, { value: "١٠" },
  //       { value: "١٤" }, { value: "٢٢" }
  //     ],
  //     correct: [
  //       { zone: 1, value: "٣٥" },
  //       { zone: 2, value: "١٠" }
  //     ]
  //   }
  // },

  // // 164 → DRAG_DROP_MULTIPLE
  // {
  //   lessonId: 164,
  //   type: "DRAG_DROP_MULTIPLE",
  //   question: "عدد طلاب السنة الثانية الذين لا يتناولون الغداء: _. إجمالي من يتناول الغداء في المدرسة: _",
  //   order: 1,
  //   challengeData: {
  //     dropZones: [{ position: 1 }, { position: 2 }],
  //     options: [
  //       { value: "٣١" }, { value: "٣٢" },
  //       { value: "٢١" }, { value: "١٠" },
  //       { value: "٢٢" }
  //     ],
  //     correct: [
  //       { zone: 1, value: "٢٢" },
  //       { zone: 2, value: "٣١" }
  //     ]
  //   }
  // },

  // // 165 → DRAG_DROP_MULTIPLE
  // {
  //   lessonId: 165,
  //   type: "DRAG_DROP_MULTIPLE",
  //   question: "السنة الأولى: _. السنة الثانية: _. السنة الثالثة: _. السنة الرابعة: _. السنة الخامسة: _",
  //   order: 1,
  //   challengeData: {
  //     dropZones: [
  //       { position: 1 }, { position: 2 },
  //       { position: 3 }, { position: 4 },
  //       { position: 5 }
  //     ],
  //     options: [
  //       { value: "٢٢" }, { value: "٢٥" },
  //       { value: "١٥" }, { value: "١٨" },
  //       { value: "١٢" }
  //     ],
  //     correct: [
  //       { zone: 1, value: "١٥" },
  //       { zone: 2, value: "١٢" },
  //       { zone: 3, value: "١٨" },
  //       { zone: 4, value: "٢٢" },
  //       { zone: 5, value: "٢٥" }
  //     ]
  //   }
  // },

  // // 166 → SELECT
  // {
  //   lessonId: 166,
  //   type: "SELECT",
  //   question: "يدخل الهواء إلى جسدي من:",
  //   order: 1,
  //   challengeData: { explanation: "يدخل الهواء من خلال الأنف" },
  //   challengeOptions: [
  //     { text: "أذني", correct: false },
  //     { text: "أنفي", correct: true  }
  //   ]
  // },

  // // 167 → SELECT
  // {
  //   lessonId: 167,
  //   type: "SELECT",
  //   question: "لكي يعيش الإنسان:",
  //   order: 1,
  //   challengeData: { explanation: "الإنسان يتنفس دون توقف" },
  //   challengeOptions: [
  //     { text: "يتنفس فقط أثناء النوم",    correct: false },
  //     { text: "يتنفس دون توقف",          correct: true  },
  //     { text: "يتنفس فقط أثناء الراحة",   correct: false }
  //   ]
  // },

  // // 168 → DRAG_DROP_MULTIPLE
  // {
  //   lessonId: 168,
  //   type: "DRAG_DROP_MULTIPLE",
  //   question: "رقم عربة الفيل: _. رقم عربة الفقمة: _. عدد عربات القطار: _",
  //   order: 1,
  //   challengeData: {
  //     dropZones: [{ position: 1 }, { position: 2 }, { position: 3 }],
  //     options: [
  //       { value: "٢" }, { value: "١" },
  //       { value: "٥" }, { value: "٦" },
  //       { value: "٤" }
  //     ],
  //     correct: [
  //       { zone: 1, value: "٥" },
  //       { zone: 2, value: "٢" },
  //       { zone: 3, value: "٥" }
  //     ]
  //   }
  // },

  // // 169 → SELECT
  // {
  //   lessonId: 169,
  //   type: "SELECT",
  //   question: "عدد المساطر ___ عدد علب الأقلام",
  //   order: 1,
  //   challengeData: { explanation: "عدد المساطر مساوٍ لعدد علب الأقلام" },
  //   challengeOptions: [
  //     { text: "أكثر من",    correct: false },
  //     { text: "أقل من",     correct: false },
  //     { text: "مساوية لـ",  correct: true  }
  //   ]
  // },

  // // 170 → SELECT
  // {
  //   lessonId: 170,
  //   type: "SELECT",
  //   question: "عدد الأقلام ___ عدد الممحاة",
  //   order: 1,
  //   challengeData: { explanation: "عدد الأقلام أكثر من عدد الممحاة" },
  //   challengeOptions: [
  //     { text: "أكثر من",    correct: true  },
  //     { text: "أقل من",     correct: false },
  //     { text: "مساوية ل",  correct: false }
  //   ]
  // },

  // // 171 → SELECT
  // {
  //   lessonId: 171,
  //   type: "SELECT",
  //   question: "عدد علب الأقلام ___ عدد الممحاة",
  //   order: 1,
  //   challengeData: { explanation: "عدد علب الأقلام أقل من عدد الممحاة" },
  //   challengeOptions: [
  //     { text: "أكثر من",    correct: false },
  //     { text: "أقل من",     correct: true  },
  //     { text: "مساوية لـ",  correct: false }
  //   ]
  // },

  // // 172 → DRAG_DROP_MULTIPLE
  // {
  //   lessonId: 172,
  //   type: "DRAG_DROP_MULTIPLE",
  //   question: "الدب في الصف _ والعمود _. الحصان في الصف _ والعمود _",
  //   order: 1,
  //   challengeData: {
  //     dropZones: [
  //       { position: 1 }, { position: 2 },
  //       { position: 3 }, { position: 4 }
  //     ],
  //     options: [
  //       { value: "2" }, { value: "1" },
  //       { value: "4" }, { value: "5" }
  //     ],
  //     correct: [
  //       { zone: 1, value: "4" },
  //       { zone: 2, value: "2" },
  //       { zone: 3, value: "2" },
  //       { zone: 4, value: "2" }
  //     ]
  //   }
  // },

  // // 173 → DRAG_DROP_MULTIPLE
  // {
  //   lessonId: 173,
  //   type: "DRAG_DROP_MULTIPLE",
  //   question: "الفيل في الصف _ والعمود _. الأسد في الصف _ والعمود _",
  //   order: 1,
  //   challengeData: {
  //     dropZones: [
  //       { position: 1 }, { position: 2 },
  //       { position: 3 }, { position: 4 }
  //     ],
  //     options: [
  //       { value: "3" }, { value: "1" },
  //       { value: "2" }, { value: "6" },
  //       { value: "4" }, { value: "5" }
  //     ],
  //     correct: [
  //       { zone: 1, value: "1" },
  //       { zone: 2, value: "6" },
  //       { zone: 3, value: "2" },
  //       { zone: 4, value: "3" }
  //     ]
  //   }
  // },

  // // 174 → SELECT
  // {
  //   lessonId: 174,
  //   type: "SELECT",
  //   question: "الحيوان في الصف الثالث والعمود الرابع هو:",
  //   order: 1,
  //   challengeData: { explanation: "الثعلب في الصف الثالث والعمود الرابع" },
  //   challengeOptions: [
  //     { text: "أسد",   correct: false },
  //     { text: "دب",    correct: false },
  //     { text: "غزال",  correct: false },
  //     { text: "ثعلب",  correct: true  }
  //   ]
  // },


  // // 175 → DRAG_DROP_MULTIPLE
  // {
  //   lessonId: 175,
  //   type: "DRAG_DROP_MULTIPLE",
  //   question: "الدائرة الحمراء في الصف _ والعمود _. الدائرة الخضراء في الصف _ والعمود _. الدائرة البنية في الصف _ والعمود _",
  //   order: 1,
  //   challengeData: {
  //     dropZones: [
  //       { position: 1 }, { position: 2 },
  //       { position: 3 }, { position: 4 },
  //       { position: 5 }, { position: 6 }
  //     ],
  //     options: [
  //       { value: "3" }, { value: "1" },
  //       { value: "2" }, { value: "4" },
  //       { value: "5" }
  //     ],
  //     correct: [
  //       { zone: 1, value: "1" },
  //       { zone: 2, value: "3" },
  //       { zone: 3, value: "4" },
  //       { zone: 4, value: "5" },
  //       { zone: 5, value: "2" },
  //       { zone: 6, value: "1" }
  //     ]
  //   }
  // },

  // // 176 → MATCH
  // {
  //   lessonId: 176,
  //   type: "MATCH",
  //   question: "ضعف الرقم",
  //   order: 1,
  //   challengeData: {
  //     left: [
  //       { value: "5 + 5" },
  //       { value: "1 + 1" },
  //       { value: "3 + 3" },
  //       { value: "2 + 2" },
  //       { value: "4 + 4" },
  //       { value: "6 + 6" }
  //     ],
  //     right: [
  //       { value: "10" },
  //       { value: "2" },
  //       { value: "6" },
  //       { value: "4" },
  //       { value: "8" },
  //       { value: "12" }
  //     ],
  //     pairs: [
  //       { left: "5 + 5", right: "10" },
  //       { left: "1 + 1", right: "2" },
  //       { left: "3 + 3", right: "6" },
  //       { left: "2 + 2", right: "4" },
  //       { left: "4 + 4", right: "8" },
  //       { left: "6 + 6", right: "12" }
  //     ]
  //   }
  // },

  // // 177 → DRAG_DROP_MULTIPLE
  // {
  //   lessonId: 177,
  //   type: "DRAG_DROP_MULTIPLE",
  //   question: "ضعف ٦ هو _ + _",
  //   order: 1,
  //   challengeData: {
  //     dropZones: [{ position: 1 }, { position: 2 }],
  //     options: [
  //       { value: "3" },
  //       { value: "6" },
  //       { value: "4" },
  //       { value: "7" },
  //       { value: "5" }
  //     ],
  //     correct: [
  //       { zone: 1, value: "6" },
  //       { zone: 2, value: "6" }
  //     ]
  //   }
  // },

  // // 178 → SELECT
  // {
  //   lessonId: 178,
  //   type: "SELECT",
  //   question: "سيلين لديها ___ صور",
  //   order: 1,
  //   challengeData: { explanation: "سيلين لديها ١٢ صورة" },
  //   challengeOptions: [
  //     { text: "١٢", correct: true  },
  //     { text: "١٣", correct: false },
  //     { text: "١١", correct: false },
  //     { text: "١٤", correct: false }
  //   ]
  // },

  // // 179 → MATCH
  // {
  //   lessonId: 179,
  //   type: "MATCH",
  //   question: "ضعف الرقم",
  //   order: 1,
  //   challengeData: {
  //     left: [
  //       { value: "5" }, { value: "1" },
  //       { value: "3" }, { value: "2" },
  //       { value: "4" }, { value: "6" },
  //       { value: "0" }, { value: "7" },
  //       { value: "9" }, { value: "8" }
  //     ],
  //     right: [
  //       { value: "10" }, { value: "2" },
  //       { value: "6" },  { value: "4" },
  //       { value: "8" },  { value: "12" },
  //       { value: "0" },  { value: "14" },
  //       { value: "18" }, { value: "16" }
  //     ],
  //     pairs: [
  //       { left: "5", right: "10" },
  //       { left: "1", right: "2" },
  //       { left: "3", right: "6" },
  //       { left: "2", right: "4" },
  //       { left: "4", right: "8" },
  //       { left: "6", right: "12" },
  //       { left: "0", right: "0" },
  //       { left: "7", right: "14" },
  //       { left: "9", right: "18" },
  //       { left: "8", right: "16" }
  //     ]
  //   }
  // },

  // // 180 → DRAG_DROP_MULTIPLE
  // {
  //   lessonId: 180,
  //   type: "DRAG_DROP_MULTIPLE",
  //   question: "المهرج ٢: _ بالونات، ضعف المهرج ١: _، نصف المهرج ١: _",
  //   order: 1,
  //   challengeData: {
  //     dropZones: [{ position: 1 }, { position: 2 }, { position: 3 }],
  //     options: [
  //       { value: "20" }, { value: "5" },
  //       { value: "10" }, { value: "11" }
  //     ],
  //     correct: [
  //       { zone: 1, value: "10" },
  //       { zone: 2, value: "20" },
  //       { zone: 3, value: "5" }
  //     ]
  //   }
  // },

  // // 181 → DRAG_DROP_MULTIPLE
  // {
  //   lessonId: 181,
  //   type: "DRAG_DROP_MULTIPLE",
  //   question: "_ + 6 = 12. 6 هو _ من 12. 12 هو _ من 6",
  //   order: 1,
  //   challengeData: {
  //     dropZones: [{ position: 1 }, { position: 2 }, { position: 3 }],
  //     options: [
  //       { value: "half" }, { value: "6" },
  //       { value: "double" }
  //     ],
  //     correct: [
  //       { zone: 1, value: "6" },
  //       { zone: 2, value: "half" },
  //       { zone: 3, value: "double" }
  //     ]
  //   }
  // },

  // // 182 → DRAG_GAME
  // {
  //   lessonId: 182,
  //   type: "DRAG_GAME",
  //   question: "أكمل نصف 16",
  //   order: 1,
  //   explanation: "مطلوب: 8 جوز",
  //   challengeData: {
  //     requiredShapes: { wal: 8 },
  //     initialShapes:  { wal: 1 }
  //   }
  // },

  // // 183 → DRAG_GAME
  // {
  //   lessonId: 183,
  //   type: "DRAG_GAME",
  //   question: "أكمل نصف 20",
  //   order: 1,
  //   explanation: "مطلوب: 10 دوائر",
  //   challengeData: {
  //     requiredShapes: { circle: 10 },
  //     initialShapes:  { circle: 1 }
  //   }
  // },

  // // 184 → DRAG_DROP_MULTIPLE
  // {
  //   lessonId: 184,
  //   type: "DRAG_DROP_MULTIPLE",
  //   question: "عدد المربعات الخضراء هو _. عدد الدوائر الخضراء هو _. عدد المثلثات الخضراء هو _",
  //   order: 1,
  //   challengeData: {
  //     dropZones: [{ position: 1 }, { position: 2 }, { position: 3 }],
  //     options: [
  //       { value: "4" }, { value: "2" },
  //       { value: "3" }, { value: "1" },
  //       { value: "5" }
  //     ],
  //     correct: [
  //       { zone: 1, value: "2" },
  //       { zone: 2, value: "2" },
  //       { zone: 3, value: "1" }
  //     ]
  //   }
  // },

  // // 185 → DRAG_DROP_MULTIPLE
  // {
  //   lessonId: 185,
  //   type: "DRAG_DROP_MULTIPLE",
  //   question: "عدد المربعات الصفراء هو _. عدد الدوائر الصفراء هو _. عدد المثلثات الصفراء هو _",
  //   order: 1,
  //   challengeData: {
  //     dropZones: [{ position: 1 }, { position: 2 }, { position: 3 }],
  //     options: [
  //       { value: "4" }, { value: "2" },
  //       { value: "3" }, { value: "1" },
  //       { value: "5" }
  //     ],
  //     correct: [
  //       { zone: 1, value: "3" },
  //       { zone: 2, value: "2" },
  //       { zone: 3, value: "5" }
  //     ]
  //   }
  // },

  // // 186 → DRAG_DROP_MULTIPLE
  // {
  //   lessonId: 186,
  //   type: "DRAG_DROP_MULTIPLE",
  //   question: "عدد المربعات الزرقاء هو _. عدد الدوائر الزرقاء هو _. عدد المثلثات الزرقاء هو _",
  //   order: 1,
  //   challengeData: {
  //     dropZones: [{ position: 1 }, { position: 2 }, { position: 3 }],
  //     options: [
  //       { value: "4" }, { value: "2" },
  //       { value: "3" }, { value: "1" },
  //       { value: "5" }
  //     ],
  //     correct: [
  //       { zone: 1, value: "4" },
  //       { zone: 2, value: "3" },
  //       { zone: 3, value: "5" }
  //     ]
  //   }
  // },

  // // 187 → SELECT
  // {
  //   lessonId: 187,
  //   type: "SELECT",
  //   question: "احسب عدد النقاط واختر الإجابة الصحيحة",
  //   order: 1,
  //   challengeData: { explanation: "إجمالي النقاط: ٣٩" },
  //   challengeOptions: [
  //     { text: "٣٨", correct: false },
  //     { text: "٣٥", correct: false },
  //     { text: "٣٩", correct: true  }
  //   ]
  // },

  // // 188 → SELECT
  // {
  //   lessonId: 188,
  //   type: "SELECT",
  //   question: "احسب عدد النقاط واختر الإجابة الصحيحة",
  //   order: 1,
  //   challengeData: { explanation: "إجمالي النقاط: ٢٧" },
  //   challengeOptions: [
  //     { text: "٢٧", correct: true  },
  //     { text: "٢٢", correct: false },
  //     { text: "٣٢", correct: false }
  //   ]
  // },

  // // 189 → SELECT
  // {
  //   lessonId: 189,
  //   type: "SELECT",
  //   question: "احسب عدد النقاط واختر الإجابة الصحيحة",
  //   order: 1,
  //   challengeData: { explanation: "إجمالي النقاط: ٣٠" },
  //   challengeOptions: [
  //     { text: "٢٠", correct: false },
  //     { text: "٣٠", correct: true  },
  //     { text: "٤٠", correct: false }
  //   ]
  // },

  // // 190 → MATCH
  // {
  //   lessonId: 190,
  //   type: "MATCH",
  //   question: "اختر كل رقم والرقم الذي يليه",
  //   order: 1,
  //   challengeData: {
  //     left: [
  //       { value: "18" }, { value: "20" }, { value: "22" },
  //       { value: "24" }, { value: "26" }, { value: "28" },
  //       { value: "30" }, { value: "32" }, { value: "34" },
  //       { value: "36" }, { value: "38" }, { value: "40" }
  //     ],
  //     right: [
  //       { value: "19" }, { value: "21" }, { value: "23" },
  //       { value: "25" }, { value: "27" }, { value: "29" },
  //       { value: "31" }, { value: "33" }, { value: "35" },
  //       { value: "37" }, { value: "39" }, { value: "41" }
  //     ],
  //     pairs: [
  //       { left: "18", right: "19" },
  //       { left: "20", right: "21" },
  //       { left: "22", right: "23" },
  //       { left: "24", right: "25" },
  //       { left: "26", right: "27" },
  //       { left: "28", right: "29" },
  //       { left: "30", right: "31" },
  //       { left: "32", right: "33" },
  //       { left: "34", right: "35" },
  //       { left: "36", right: "37" },
  //       { left: "38", right: "39" },
  //       { left: "40", right: "41" }
  //     ]
  //   }
  // },

  // // 191 → DRAG_DROP_MULTIPLE
  // {
  //   lessonId: 191,
  //   type: "DRAG_DROP_MULTIPLE",
  //   question: "ثلاثون: _. ستة عشر: _. عشرة: _. سبعة: _. واحد وثلاثون: _. ثمانية وثلاثون: _. تسعة: _",
  //   order: 1,
  //   challengeData: {
  //     dropZones: Array.from({ length: 7 }, (_, i) => ({ position: i + 1 })),
  //     options: [
  //       { value: "16" }, { value: "9" }, { value: "30" },
  //       { value: "10" }, { value: "31" }, { value: "7" },
  //       { value: "38" }
  //     ],
  //     correct: [
  //       { zone: 1, value: "30" },
  //       { zone: 2, value: "16" },
  //       { zone: 3, value: "10" },
  //       { zone: 4, value: "7"  },
  //       { zone: 5, value: "31" },
  //       { zone: 6, value: "38" },
  //       { zone: 7, value: "9"  }
  //     ]
  //   }
  // },

  // // 192 → MATCH
  // {
  //   lessonId: 192,
  //   type: "MATCH",
  //   question: "اربط كل طعام بمصدره",
  //   order: 1,
  //   challengeData: {
  //     left: [
  //       { value: "لحم أحمر🥩" },
  //       { value: "خضروات🥕🍅🌰" },
  //       { value: "بيض 🥚" },
  //       { value: "لحم أبيض 🍗" },
  //       { value: "عصير 🍹" },
  //       { value: "فواكه 🍓🍒🍍" },
  //       { value: "جبن 🧀" },
  //       { value: "خبز 🍞" },
  //       { value: "الحليب ومشتقاته 🥛" }
  //     ],
  //     right: [
  //       { value: "مصدر حيواني" },
  //       { value: "مصدر نباتي" }
  //     ],
  //     pairs: [
  //       { left: "لحم أحمر🥩",            right: "مصدر حيواني" },
  //       { left: "خضروات🥕🍅🌰",         right: "مصدر نباتي" },
  //       { left: "بيض 🥚",               right: "مصدر حيواني" },
  //       { left: "لحم أبيض 🍗",          right: "مصدر حيواني" },
  //       { left: "عصير 🍹",              right: "مصدر نباتي" },
  //       { left: "فواكه 🍓🍒🍍",          right: "مصدر نباتي" },
  //       { left: "جبن 🧀",               right: "مصدر حيواني" },
  //       { left: "خبز 🍞",               right: "مصدر نباتي" },
  //       { left: "الحليب ومشتقاته 🥛",   right: "مصدر حيواني" }
  //     ]
  //   }
  // },

  // // 193 → DRAG_DROP_MULTIPLE
  // {
  //   lessonId: 193,
  //   type: "DRAG_DROP_MULTIPLE",
  //   question: "٥٠ ضعف ٢٥. ٢٠ _ ٤٠. ٩ _ ١٨. ٧ _ ١٤. ٣٠ _ ١٥. ٤٨ _ ٢٤. ٢٥ _ ٥٠.",
  //   order: 1,
  //   challengeData: {
  //     dropZones: Array.from({ length: 6 }, (_, i) => ({ position: i + 1 })),
  //     options: [
  //       { value: "نصف" },
  //       { value: "ضعف" }
  //     ],
  //     correct: [
  //       { zone: 1, value: "ضعف" },
  //       { zone: 2, value: "نصف" },
  //       { zone: 3, value: "نصف" },
  //       { zone: 4, value: "نصف" },
  //       { zone: 5, value: "ضعف" },
  //       { zone: 6, value: "ضعف" }
  //     ]
  //   }
  // },

  // // 194 → DRAG_GAME
  // {
  //   lessonId: 194,
  //   type: "DRAG_GAME",
  //   question: "7 - 3 = ?",
  //   order: 1,
  //   explanation: "مطلوب: 4 دوائر",
  //   challengeData: {
  //     requiredShapes: { circle: 4 },
  //     initialShapes:  { circle: 0 }
  //   }
  // },

  // // 195 → DRAG_GAME
  // {
  //   lessonId: 195,
  //   type: "DRAG_GAME",
  //   question: "5 + 3 = ?",
  //   order: 1,
  //   explanation: "مطلوب: 8 مثلثات",
  //   challengeData: {
  //     requiredShapes: { triangle: 8 },
  //     initialShapes:  { triangle: 0 }
  //   }
  // },

  // // 196 → DRAG_GAME
  // {
  //   lessonId: 196,
  //   type: "DRAG_GAME",
  //   question: "20 - 13 = ?",
  //   order: 1,
  //   explanation: "مطلوب: 7 بيضات",
  //   challengeData: {
  //     requiredShapes: { eggs: 7 },
  //     initialShapes:  { eggs: 0 }
  //   }
  // },

  // // 197 → MATCH
  // {
  //   lessonId: 197,
  //   type: "MATCH",
  //   question: "اختر المعادلات التي تساوي عشرة وتلك التي لا تساوي",
  //   order: 1,
  //   challengeData: {
  //     left: [
  //       { value: "1+8" }, { value: "5+5" }, { value: "4+5" },
  //       { value: "3+7" }, { value: "10+0" }, { value: "6+3" },
  //       { value: "9+1" }, { value: "6+4" }, { value: "2+7" },
  //       { value: "3+5" }, { value: "3+7" }
  //     ],
  //     right: [
  //       { value: "≠10" }, { value: "10" }
  //     ],
  //     pairs: [
  //       { left: "1+8",  right: "≠10" },
  //       { left: "5+5",  right: "10"  },
  //       { left: "4+5",  right: "≠10" },
  //       { left: "3+7",  right: "10"  },
  //       { left: "10+0", right: "10"  },
  //       { left: "6+3",  right: "≠10" },
  //       { left: "9+1",  right: "10"  },
  //       { left: "6+4",  right: "10"  },
  //       { left: "2+7",  right: "≠10" },
  //       { left: "3+5",  right: "≠10" },
  //       { left: "3+7",  right: "10"  }
  //     ]
  //   }
  // },

  // // 198 → DRAG_DROP_MULTIPLE
  // {
  //   lessonId: 198,
  //   type: "DRAG_DROP_MULTIPLE",
  //   question: "--->   _ , _ , _ ,  _ , _ , _ ,  _ , _ , _",
  //   order: 1,
  //   challengeData: {
  //     dropZones: Array.from({ length: 9 }, (_, i) => ({ position: i + 1 })),
  //     options: [
  //       { value: "23" }, { value: "35" }, { value: "24" },
  //       { value: "34" }, { value: "22" }, { value: "33" },
  //       { value: "21" }, { value: "32" }, { value: "31" }
  //     ],
  //     correct: [
  //       { zone: 1, value: "21" },
  //       { zone: 2, value: "22" },
  //       { zone: 3, value: "23" },
  //       { zone: 4, value: "24" },
  //       { zone: 5, value: "31" },
  //       { zone: 6, value: "32" },
  //       { zone: 7, value: "33" },
  //       { zone: 8, value: "34" },
  //       { zone: 9, value: "35" }
  //     ]
  //   }
  // },

  // // 199 → DRAG_DROP_MULTIPLE
  // {
  //   lessonId: 199,
  //   type: "DRAG_DROP_MULTIPLE",
  //   question: "23 , _ , _ , 29 , _ , _ , 35 , _",
  //   order: 1,
  //   challengeData: {
  //     dropZones: Array.from({ length: 5 }, (_, i) => ({ position: i + 1 })),
  //     options: [
  //       { value: "37" }, { value: "30" },
  //       { value: "27" }, { value: "25" },
  //       { value: "32" }
  //     ],
  //     correct: [
  //       { zone: 1, value: "25" },
  //       { zone: 2, value: "27" },
  //       { zone: 3, value: "30" },
  //       { zone: 4, value: "32" },
  //       { zone: 5, value: "37" }
  //     ]
  //   }
  // },

  // // 200 → MATCH
  // {
  //   lessonId: 200,
  //   type: "MATCH",
  //   question: "للحفاظ على صحتك، قررت ممارسة الرياضة في الهواء النقي الذي ستجده في:",
  //   order: 1,
  //   challengeData: {
  //     left: [
  //       { value: "في الحديقة العامة" },
  //       { value: "في المزرعة" },
  //       { value: "في شوارع المدينة" },
  //       { value: "في الجبل" },
  //       { value: "في المصنع" },
  //       { value: "في مكب النفايات" }
  //     ],
  //     right: [
  //       { value: "هواء نقي" },
  //       { value: "هواء ملوث" }
  //     ],
  //     pairs: [
  //       { left: "في الحديقة العامة",  right: "هواء نقي"    },
  //       { left: "في المزرعة",         right: "هواء نقي"    },
  //       { left: "في شوارع المدينة",   right: "هواء ملوث"  },
  //       { left: "في الجبل",           right: "هواء نقي"    },
  //       { left: "في المصنع",          right: "هواء ملوث"  },
  //       { left: "في مكب النفايات",    right: "هواء ملوث"  }
  //     ]
  //   }
  // }





];
