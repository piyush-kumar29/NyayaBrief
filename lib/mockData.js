function addHoursIso(hours, baseMs = Date.now()) {
  return new Date(baseMs + hours * 60 * 60 * 1000).toISOString();
}

function daysAgoIstDate(daysAgo, baseMs = Date.now()) {
  const target = new Date(baseMs - daysAgo * 24 * 60 * 60 * 1000);
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(target);
  const get = (type) => parts.find((p) => p.type === type)?.value || "01";
  return `${get("year")}-${get("month")}-${get("day")}`;
}

export function buildMockJudgments(baseMs = Date.now()) {
  return [
  {
    id: "dlct01-004821-2025",
    cnrNumber: "DLCT01-004821-2025",
    caseNumber: "CS (COMM) 412/2025",
    title: "M/s Kaveri Precision Tools Pvt. Ltd. v. Northstar Infra Equipments LLP",
    petitioner: "M/s Kaveri Precision Tools Pvt. Ltd.",
    respondent: "Northstar Infra Equipments LLP & Ors.",
    courtName: "District Judge (Commercial Court)-04, Central District",
    district: "Tis Hazari, Central Delhi",
    state: "Delhi",
    division: "Commercial",
    presidingOfficer: "Sh. Arvind Kumar Sharma, DHJS",
    judgmentDate: daysAgoIstDate(2, baseMs),
    pageCount: 34,
    readTimeSavedMins: 48,
    status: "Citations Verified",
    outcome: "Decreed in Part",
    legalBrief: {
      overview:
        "Commercial recovery suit under Order XXXVII CPC read with Section 12A of the Commercial Courts Act, 2015, concerning unpaid industrial machinery invoices totaling Rs. 42,60,000/- and disputed quality debit notes.",
      issuesFramed: [
        "Whether pre-institution mediation under Section 12A of the Commercial Courts Act, 2015 was duly complied with prior to institution of the suit.",
        "Whether unsigned post-delivery quality debit notes issued after 90 days can defeat a liquidated invoice claim supported by e-Way Bills and GST GSTR-1 filings.",
        "Rate of pendente lite and future interest allowable under Section 34 CPC read with MSMED Act principles.",
      ],
      ratioDecidendi:
        "Once tax invoices, corresponding e-Way Bills, and GSTR-2B input tax credit availment by the Defendant are established on record, belated unilateral debit notes unsupported by contemporaneous Section 42 Sale of Goods Act rejection notice do not raise a triable defence.",
      operativeOrder:
        "Suit decreed in part for principal sum of Rs. 38,40,000/- along with simple interest @ 9% per annum from date of institution till realization and proportionate costs under Section 35 CPC.",
    },
    plainEnglish: {
      summary:
        "The Commercial Court at Tis Hazari ruled mostly in favour of Kaveri Precision Tools, ordering Northstar Infra to pay Rs. 38.40 lakhs plus 9% annual interest for industrial machinery delivered.",
      whatThisMeans:
        "Because the buyer claimed GST credit on the invoices and never complained about defects in writing within a reasonable time, their late 'quality deduction' excuse was rejected.",
      nextSteps: [
        "File draft decree sheet calculation within 7 days for Registry verification.",
        "Monitor compliance hearing scheduled within 48 hours for partial deposit.",
        "Keep Execution Petition under Order XXI Rule 11 CPC ready if payment defaults past 30 days.",
      ],
    },
    paragraphs: [
      {
        num: 1,
        heading: "Institution & Commercial Jurisdiction",
        text: "The Plaintiff, a micro-enterprise engaged in CNC tooling manufacture, has instituted the present commercial suit seeking recovery of Rs. 42,60,000/- together with pendente lite interest. Having exhausted mandatory pre-institution mediation before the Central District Legal Services Authority resulting in a Non-Starter Report dated 14.02.2025, the threshold mandate of Section 12A of the Commercial Courts Act, 2015 stands satisfied.",
        highlights: [
          {
            phrase: "threshold mandate of Section 12A of the Commercial Courts Act, 2015 stands satisfied",
            note: "Meets Patil Automation mandatory mediation bar.",
            pointId: "lp-1",
          },
        ],
      },
      {
        num: 2,
        heading: "Factual Matrix & Delivery Proof",
        text: "Between April and September 2024, the Plaintiff supplied four precision boring assemblies against seven tax invoices (Ex. PW-1/4 to PW-1/10). Delivery is corroborated by digitally generated e-Way Bills bearing transporter acknowledgments and admitted receipt of goods at the Defendant's Bawana Industrial Area unit.",
      },
      {
        num: 3,
        heading: "GST Credit & Admission by Conduct",
        text: "Crucially, PW-2 from the Goods and Services Tax department produced certified GSTR-2B auto-drafted returns establishing that the Defendant availed full Input Tax Credit amounting to Rs. 7,66,800/- on the impugned invoices without issuing any credit reversal or rejection memo under Section 42 of the Sale of Goods Act, 1930.",
        highlights: [
          {
            phrase: "availed full Input Tax Credit amounting to Rs. 7,66,800/- on the impugned invoices",
            note: "Strongest evidentiary anchor proving acceptance of goods.",
            pointId: "lp-2",
          },
        ],
      },
      {
        num: 4,
        heading: "Belated Quality Debit Notes",
        text: "In defence, DW-1 relied upon two unsigned internal debit notes dated 19.12.2024 purporting to deduct Rs. 11,20,000/- towards spindle calibration defects. However, cross-examination revealed no contemporaneous email, WhatsApp notice, or joint inspection report within the 15-day contractual warranty window.",
      },
      {
        num: 5,
        heading: "Evidentiary Standard under BSA 2023",
        text: "Electronic ledger extracts and GST portal printouts tendered by the Plaintiff were duly accompanied by an affidavit under Section 63 of the Bharatiya Sakshya Adhiniyam, 2023 (corresponding to Section 65B of the erstwhile Indian Evidence Act, 1872), rendering them admissible without formal challenge to hash integrity.",
        highlights: [
          {
            phrase: "affidavit under Section 63 of the Bharatiya Sakshya Adhiniyam, 2023",
            note: "BSA Sec 63 electronic evidence compliance upheld.",
            pointId: "lp-3",
          },
        ],
      },
      {
        num: 6,
        heading: "Quantification & Operative Decree",
        text: "Adjusting an admitted advance of Rs. 4,20,000/- remitted via RTGS on 02.10.2024, the net principal liability is determined at Rs. 38,40,000/-. Contractual interest at 24% per annum is declined as penal; instead, commercial interest @ 9% per annum under Section 34 CPC is awarded from the date of suit till realization. Decree sheet be drawn accordingly.",
        highlights: [
          {
            phrase: "commercial interest @ 9% per annum under Section 34 CPC is awarded",
            note: "24% contractual rate scaled down to 9% p.a.",
            pointId: "lp-4",
          },
        ],
      },
    ],
    legalPoints: [
      {
        id: "lp-1",
        title: "Section 12A Commercial Courts Act Compliance",
        holding:
          "Non-Starter Report from DLSA prior to plaint registration satisfies Patil Automation mandatory mediation requirement.",
        paragraphRefs: [1],
        tag: "Procedural Finding",
      },
      {
        id: "lp-2",
        title: "GST Input Tax Credit Estops Blanket Denial of Delivery",
        holding:
          "Availment of Input Tax Credit in GSTR-2B coupled with absence of timely Section 42 Sale of Goods Act notice establishes deemed acceptance.",
        paragraphRefs: [2, 3, 4],
        tag: "Ratio Decidendi",
      },
      {
        id: "lp-3",
        title: "Electronic Evidence Admissibility under BSA Section 63",
        holding:
          "Portal-generated GST returns and tally ledgers supported by a Section 63 BSA certificate are admissible in commercial trials.",
        paragraphRefs: [5],
        tag: "Evidentiary Ruling",
      },
      {
        id: "lp-4",
        title: "Scaling Down Penal Interest under Section 34 CPC",
        holding:
          "Unconscionable 24% default interest moderated to 9% simple commercial interest per annum from suit filing.",
        paragraphRefs: [6],
        tag: "Operative Relief",
      },
    ],
    citations: [
      {
        id: "cit-1",
        cite: "Patil Automation Pvt. Ltd. v. Rakheja Engineers Pvt. Ltd., (2022) 10 SCC 1",
        statuteOrCourt: "Supreme Court of India",
        proposition: "Section 12A Commercial Courts Act pre-institution mediation is mandatory.",
        paragraphRef: 1,
        verified: true,
      },
      {
        id: "cit-2",
        cite: "Section 63, Bharatiya Sakshya Adhiniyam, 2023",
        statuteOrCourt: "Central Statute (BSA 2023)",
        proposition: "Certificate requirement for admissibility of electronic records.",
        paragraphRef: 5,
        verified: true,
      },
      {
        id: "cit-3",
        cite: "Section 42, Sale of Goods Act, 1930",
        statuteOrCourt: "Central Statute",
        proposition: "Retention of goods beyond reasonable time without intimation constitutes acceptance.",
        paragraphRef: 3,
        verified: true,
      },
      {
        id: "cit-4",
        cite: "Central Bank of India v. Ravindra, (2002) 1 SCC 367",
        statuteOrCourt: "Supreme Court of India",
        proposition: "Judicial discretion under Section 34 CPC to moderate penal pendente lite interest.",
        paragraphRef: 6,
        verified: false,
      },
    ],
    similarJudgments: [
      {
        id: "sim-1",
        caseTitle: "Bharat Forge Components v. Apex Auto Assemblies",
        citation: "CS (COMM) 198/2024 (Delhi HC)",
        court: "High Court of Delhi",
        year: 2024,
        matchPercent: 94,
        overlapReason: "GSTR-2B ITC availment defeating belated defect debit notes",
      },
      {
        id: "sim-2",
        caseTitle: "Shakti Polymer Works v. Navrang Packaging",
        citation: "2025 SCC OnLine Del 1142",
        court: "High Court of Delhi",
        year: 2025,
        matchPercent: 87,
        overlapReason: "Section 63 BSA electronic ledger certification & 9% interest moderation",
      },
      {
        id: "sim-3",
        caseTitle: "Vardhman Steels v. Hindon Infra Projects",
        citation: "CS (COMM) 89/2023 (Saket)",
        court: "District Court, South Delhi",
        year: 2023,
        matchPercent: 79,
        overlapReason: "Section 12A non-starter report & Order XXXVII commercial recovery",
      },
    ],
    translations: {
      hi: {
        overview:
          "वाणिज्यिक न्यायालय अधिनियम, 2015 की धारा 12A तथा आदेश XXXVII CPC के अंतर्गत ₹42,60,000/- के बकाया औद्योगिक मशीनरी चालानों और विवादित गुणवत्ता डेबिट नोट्स की वसूली का वाणिज्यिक वाद।",
        executiveSummary:
          "जब टैक्स इनवॉइस, संबंधित ई-वे बिल (e-Way Bills) और प्रतिवादी द्वारा GSTR-2B इनपुट टैक्स क्रेडिट (ITC) का लाभ उठाना अभिलेख पर सिद्ध हो जाता है, तो माल अस्वीकार करने के समकालीन नोटिस के बिना बाद में जारी किए गए अहस्ताक्षरित गुणवत्ता डेबिट नोट कोई वैध बचाव प्रस्तुत नहीं करते।",
        issuesFramed: [
          "क्या वाद दायर करने से पूर्व वाणिज्यिक न्यायालय अधिनियम, 2015 की धारा 12A के तहत अनिवार्य मध्यस्थता का पालन किया गया था।",
          "क्या ई-वे बिल और GSTR-1 फाइलिंग से समर्थित तरल चालान दावे को 90 दिन बाद जारी अहस्ताक्षरित गुणवत्ता डेबिट नोट्स से निरस्त किया जा सकता है।",
          "MSMED अधिनियम सिद्धांतों के साथ पठित धारा 34 CPC के तहत वादकालीन एवं भावी ब्याज की स्वीकार्य दर।",
        ],
        operativeOrder:
          "₹38,40,000/- की मूल राशि के साथ वाद दाखिल करने की तिथि से वसूली तक 9% वार्षिक साधारण ब्याज और धारा 35 CPC के तहत आनुपातिक व्यय सहित वाद आंशिक रूप से डिक्री किया गया।",
        plainEnglishSummary:
          "तीस हजारी वाणिज्यिक न्यायालय ने कावेरी प्रिसिजन टूल्स के पक्ष में आंशिक डिक्री पारित करते हुए नॉर्थस्टार इन्फ्रा को मशीनरी बकाया के रूप में ₹38.40 लाख तथा 9% वार्षिक साधारण ब्याज अदा करने का आदेश दिया।",
        whatThisMeans:
          "चूँकि खरीदार ने इनवॉइस पर GST क्रेडिट का दावा किया और उचित समय के भीतर खराबी की कोई लिखित शिकायत नहीं की, इसलिए अदालत ने उनका बाद का 'गुणवत्ता कटौती' वाला बहाना खारिज कर दिया।",
        keyLegalPoints: [
          {
            title: "धारा 12A वाणिज्यिक न्यायालय अधिनियम का अनुपालन",
            holding:
              "वाद दायर करने से पूर्व DLSA से प्राप्त नॉन-स्टार्टर रिपोर्ट अनिवार्य मध्यस्थता की शर्त को पूरा करती है।",
          },
          {
            title: "GST इनपुट टैक्स क्रेडिट से सुपुर्दगी से इनकार पर रोक",
            holding:
              "GSTR-2B में ITC का लाभ उठाना और धारा 42 माल विक्रय अधिनियम के तहत समय पर आपत्ति न करना माल की स्वीकृति सिद्ध करता है।",
          },
          {
            title: "BSA धारा 63 के तहत इलेक्ट्रॉनिक साक्ष्य की ग्राह्यता",
            holding:
              "धारा 63 भारतीय साक्ष्य अधिनियम (BSA) प्रमाणपत्र के साथ प्रस्तुत GST पोर्टल प्रिंटआउट व टैली लेजर वाणिज्यिक मुकदमों में ग्राह्य हैं।",
          },
          {
            title: "धारा 34 CPC के तहत दंडात्मक ब्याज में संशोधन",
            holding:
              "24% के अत्यधिक संविदात्मक ब्याज को घटाकर वाद दाखिल करने की तिथि से 9% वार्षिक साधारण वाणिज्यिक ब्याज तय किया गया।",
          },
        ],
        nextSteps: [
          "रजिस्ट्री सत्यापन हेतु 7 दिनों के भीतर डिक्री शीट गणना प्रस्तुत करें।",
          "आंशिक जमा अनुपालन के लिए 48 घंटों के भीतर सूचीबद्ध सुनवाई पर नज़र रखें।",
          "30 दिनों से अधिक भुगतान चूक होने पर Order XXI Rule 11 CPC के तहत निष्पादन याचिका तैयार रखें।",
        ],
        paragraphs: [
          {
            num: 1,
            heading: "वाद संस्थिता एवं वाणिज्यिक क्षेत्राधिकार",
            text: "वादी, जो सीएनसी टूलिंग निर्माण में संलग्न एक सूक्ष्म-उद्यम है, ने ₹42,60,000/- तथा वादकालीन ब्याज की वसूली हेतु यह वाणिज्यिक वाद दायर किया है। केंद्रीय ज़िला विधिक सेवा प्राधिकरण के समक्ष अनिवार्य मध्यस्थता से 14.02.2025 की नॉन-स्टार्टर रिपोर्ट प्राप्त होने के कारण धारा 12A वाणिज्यिक न्यायालय अधिनियम की शर्त पूर्ण होती है।",
          },
          {
            num: 2,
            heading: "तथ्यात्मक स्थिति एवं सुपुर्दगी का प्रमाण",
            text: "अप्रैल से सितंबर 2024 के मध्य वादी ने सात कर चालानों (Ex. PW-1/4 से PW-1/10) के विरुद्ध चार बोरिंग असेंबली की आपूर्ति की। डिजिटल ई-वे बिल और बवाना औद्योगिक इकाई पर माल प्राप्ति की स्वीकृति से सुपुर्दगी प्रमाणित होती है।",
          },
          {
            num: 3,
            heading: "GST क्रेडिट एवं आचरण द्वारा स्वीकृति",
            text: "महत्वपूर्ण रूप से, GST विभाग के साक्षी PW-2 द्वारा प्रस्तुत प्रमाणित GSTR-2B रिटर्न से सिद्ध होता है कि प्रतिवादी ने बिना धारा 42 माल विक्रय अधिनियम का अस्वीकृति नोटिस दिए ₹7,66,800/- का पूर्ण इनपुट टैक्स क्रेडिट प्राप्त किया।",
          },
          {
            num: 4,
            heading: "विलंबित गुणवत्ता डेबिट नोट्स",
            text: "बचाव में DW-1 ने 19.12.2024 के दो अहस्ताक्षरित आंतरिक डेबिट नोट्स पर भरोसा किया, परंतु जिरह में 15-दिन की वारंटी अवधि के भीतर कोई समकालीन ईमेल, व्हाट्सएप सूचना या संयुक्त निरीक्षण रिपोर्ट नहीं मिली।",
          },
          {
            num: 5,
            heading: "BSA 2023 के तहत साक्ष्य का मानक",
            text: "वादी द्वारा प्रस्तुत इलेक्ट्रॉनिक लेजर और GST पोर्टल प्रिंटआउट भारतीय साक्ष्य अधिनियम (BSA), 2023 की धारा 63 (पूर्ववर्ती धारा 65B) के शपथ-पत्र से समर्थित होने के कारण विधिवत ग्राह्य हैं।",
          },
          {
            num: 6,
            heading: "राशि निर्धारण एवं प्रवर्तन डिक्री",
            text: "02.10.2024 को RTGS द्वारा प्राप्त ₹4,20,000/- के अग्रिम को समायोजित करते हुए शुद्ध मूल देयता ₹38,40,000/- तय की गई। 24% दंडात्मक ब्याज अस्वीकार कर धारा 34 CPC के तहत 9% वार्षिक साधारण ब्याज प्रदान किया जाता है।",
          },
        ],
      },
      hinglish: {
        overview:
          "Commercial Courts Act, 2015 ki Section 12A aur Order XXXVII CPC ke under Rs. 42,60,000/- ke unpaid machinery invoices aur disputed quality debit notes ki recovery ka commercial suit.",
        executiveSummary:
          "Court ne clearly hold kiya ki jab tax invoices, e-Way Bills aur Defendant dwara GSTR-2B Input Tax Credit (ITC) avail karna record par prove ho chuka hai, tab bina timely Section 42 rejection notice ke baad mein banaye gaye unsigned debit notes koi triable defence nahi banate.",
        issuesFramed: [
          "Kya suit file karne se pehle Commercial Courts Act, 2015 ki Section 12A ke under pre-institution mediation comply hui thi.",
          "Kya e-Way Bills aur GSTR-1 filings se supported liquidated invoice claim ko 90 din baad issue kiye gaye unsigned debit notes se defeat kiya ja sakta hai.",
          "MSMED Act principles ke saath Section 34 CPC ke under pendente lite aur future interest rate kitna hona chahiye.",
        ],
        operativeOrder:
          "Suit Rs. 38,40,000/- principal sum ke liye partly decreed hua saath hi institution date se realization tak 9% per annum simple interest aur Section 35 CPC proportionate costs ke orders.",
        plainEnglishSummary:
          "Tis Hazari Commercial Court ne Kaveri Precision Tools ke favour mein decree pass ki aur Northstar Infra ko Rs. 38.40 lakh principal plus 9% annual interest pay karne ka order diya.",
        whatThisMeans:
          "Kyunki buyer ne invoices par GST credit claim kar liya tha aur time par koi defect complaint nahi ki, isliye Court ne unka late 'quality deduction' wala excuse reject kar diya.",
        keyLegalPoints: [
          {
            title: "Section 12A Commercial Courts Act Compliance",
            holding:
              "Suit file karne se pehle DLSA ki Non-Starter Report mandatory pre-institution mediation ki requirement poori karti hai.",
          },
          {
            title: "GST Input Tax Credit se Delivery Denial Estop",
            holding:
              "GSTR-2B mein ITC lena aur Sale of Goods Act Sec 42 ke under notice na dena deemed acceptance prove karta hai.",
          },
          {
            title: "BSA Section 63 Electronic Evidence Admissibility",
            holding:
              "Section 63 BSA certificate ke saath portal GST returns aur Tally ledgers commercial trial mein fully admissible hain.",
          },
          {
            title: "Section 34 CPC ke under Penal Interest Moderation",
            holding:
              "24% default interest ko penal maante hue Court ne 9% simple commercial interest per annum fix kiya.",
          },
        ],
        nextSteps: [
          "7 din ke andar Registry verification ke liye draft decree sheet calculation file karein.",
          "48 hours mein hone wali partial deposit compliance hearing ko docket mein track karein.",
          "Agar 30 days mein payment default hota hai toh Order XXI Rule 11 CPC Execution Petition ready rakhein.",
        ],
        paragraphs: [
          {
            num: 1,
            heading: "Institution & Commercial Jurisdiction",
            text: "Plaintiff, ek CNC tooling micro-enterprise, ne Rs. 42,60,000/- aur interest recovery ke liye yeh commercial suit file kiya hai. Central DLSA ke saamne pre-institution mediation se 14.02.2025 ki Non-Starter Report milne ke baad Section 12A Commercial Courts Act ka mandate satisfy hota hai.",
          },
          {
            num: 2,
            heading: "Factual Matrix & Delivery Proof",
            text: "April se September 2024 ke beech Plaintiff ne 7 tax invoices par 4 precision boring assemblies supply ki. Delivery e-Way Bills aur Defendant ki Bawana Industrial Area unit par acknowledged receipt se corroborate hoti hai.",
          },
          {
            num: 3,
            heading: "GST Credit & Admission by Conduct",
            text: "Sabse ahem, GST department ke PW-2 ne certified GSTR-2B returns produce kiye jisse prove hua ki Defendant ne bina kisi Section 42 Sale of Goods Act rejection notice ke Rs. 7,66,800/- ka poora Input Tax Credit avail kar liya.",
          },
          {
            num: 4,
            heading: "Belated Quality Debit Notes",
            text: "Defence mein DW-1 ne 19.12.2024 ke 2 unsigned internal debit notes par bharosa kiya, lekin cross-examination mein 15-day warranty window ke andar koi email, WhatsApp notice ya joint inspection report nahi mili.",
          },
          {
            num: 5,
            heading: "BSA 2023 ke Under Evidentiary Standard",
            text: "Electronic ledger extracts aur GST portal printouts ke saath Section 63 Bharatiya Sakshya Adhiniyam, 2023 (pehle Section 65B Evidence Act) ka affidavit laga tha, isliye yeh records poori tarah admissible hain.",
          },
          {
            num: 6,
            heading: "Quantification & Operative Decree",
            text: "02.10.2024 ke Rs. 4,20,000/- RTGS advance ko adjust karke net principal Rs. 38,40,000/- fix hua. 24% penal rate decline karke Section 34 CPC ke under 9% simple interest per annum award kiya jata hai.",
          },
        ],
      },
    },
  },
  {
    id: "dlnd02-011904-2025",
    cnrNumber: "DLND02-011904-2025",
    caseNumber: "CC NI ACT 1842/2025",
    title: "Raghavendra Singhania v. Meridian Logistics & Supply Chain Pvt. Ltd.",
    petitioner: "Raghavendra Singhania",
    respondent: "Meridian Logistics & Supply Chain Pvt. Ltd. & Anr.",
    courtName: "Judicial Magistrate First Class (NI Act)-02, New Delhi District",
    district: "Patiala House, New Delhi",
    state: "Delhi",
    division: "Criminal",
    presidingOfficer: "Ms. Vasundhara Nair, DJS",
    judgmentDate: daysAgoIstDate(1, baseMs),
    pageCount: 22,
    readTimeSavedMins: 32,
    status: "Summarized",
    outcome: "Allowed",
    legalBrief: {
      overview:
        "Complaint under Section 138 read with Section 141 of the Negotiable Instruments Act, 1881 regarding dishonour of cheque amounting to Rs. 18,50,000/- returned with endorsement 'Funds Insufficient'.",
      issuesFramed: [
        "Whether statutory presumption under Sections 118(a) and 139 of the NI Act stood triggered upon admission of signature on Ex. CW-1/A.",
        "Whether Accused No. 2 (Managing Director) discharged the reverse onus on preponderance of probabilities by pleading 'security cheque'.",
      ],
      ratioDecidendi:
        "A mere assertion that a signed cheque was handed over as 'security' does not rebut the Section 139 NI Act presumption unless the accused demonstrates by cogent evidence that no legally enforceable debt subsisted on the date of presentation.",
      operativeOrder:
        "Accused No. 1 company and Accused No. 2 held guilty under Section 138 NI Act. Matter listed for hearing on quantum of sentence and compensation under Section 395 BNSS.",
    },
    plainEnglish: {
      summary:
        "The Patiala House Magistrate convicted Meridian Logistics and its Managing Director in an Rs. 18.50 lakh cheque bounce case after their 'security cheque' defence failed.",
      whatThisMeans:
        "Once someone admits signing a cheque, the law assumes it was issued for a valid debt. Simply calling it a 'security cheque' without proving the debt was already paid is not enough.",
      nextSteps: [
        "Appear for arguments on sentence and Section 395 BNSS compensation on the next date.",
        "Prepare interest calculation sheet at 9% p.a. from cheque dishonour date to seek maximum compensation.",
      ],
    },
    paragraphs: [
      {
        num: 1,
        heading: "Cognizance & Statutory Compliance",
        text: "The Complainant presented cheque bearing No. 448912 dated 10.03.2025 for Rs. 18,50,000/- drawn on HDFC Bank, Connaught Place branch, which was returned unpaid vide return memo dated 14.03.2025 with remarks 'Funds Insufficient'. Demand notice under Section 138(b) NI Act was dispatched within 30 days and duly served as per India Post tracking Ex. CW-1/D.",
      },
      {
        num: 2,
        heading: "Notice Framing under Section 274 BNSS",
        text: "Substance of accusation was explained to Accused No. 2 (on behalf of self and Accused No. 1 company) under Section 274 of the Bharatiya Nagarik Suraksha Sanhita, 2023. Accused admitted signature on the cheque while claiming it was issued as blank security under a 2023 fleet lease agreement.",
        highlights: [
          {
            phrase: "Accused admitted signature on the cheque while claiming it was issued as blank security",
            note: "Triggers mandatory Sec 118 & Sec 139 presumption.",
            pointId: "lp-ni-1",
          },
        ],
      },
      {
        num: 3,
        heading: "Reverse Onus & Bir Singh Principle",
        text: "Following Bir Singh v. Mukesh Kumar, once signature is admitted, Section 139 NI Act mandates a presumption that the cheque was issued in discharge of a legally enforceable liability, even if particulars were filled by the payee pursuant to implied authority under Section 20 NI Act.",
        highlights: [
          {
            phrase: "Section 139 NI Act mandates a presumption that the cheque was issued in discharge of a legally enforceable liability",
            note: "Core ratio on reverse onus standard.",
            pointId: "lp-ni-2",
          },
        ],
      },
      {
        num: 4,
        heading: "Vicarious Liability of Managing Director",
        text: "Specific averments in Paragraph 4 of the complaint establish that Accused No. 2 was the signatory and Managing Director in charge of day-to-day financial affairs within the meaning of Section 141 NI Act. No independent ledger or bank statement was led in defence evidence to prove prior discharge.",
      },
      {
        num: 5,
        heading: "Conviction & Listing for Sentence",
        text: "Accused No. 1 and Accused No. 2 are convicted for the offence punishable under Section 138 read with Section 141 NI Act. List for hearing on sentence and compensation under Section 395 BNSS (erstwhile Section 357 CrPC) within 48 hours.",
      },
    ],
    legalPoints: [
      {
        id: "lp-ni-1",
        title: "Admission of Signature Triggers Section 139 Presumption",
        holding:
          "Admission during Section 274 BNSS notice framing shifts evidentiary burden onto accused to prove absence of consideration.",
        paragraphRefs: [2],
        tag: "Procedural Finding",
      },
      {
        id: "lp-ni-2",
        title: "Security Cheque Plea Fails Without Debt Extinguishment Proof",
        holding:
          "Even a cheque originally tendered as security attracts Section 138 once liability crystallizes and remains unpaid on presentation date.",
        paragraphRefs: [3, 4],
        tag: "Ratio Decidendi",
      },
    ],
    citations: [
      {
        id: "cit-ni-1",
        cite: "Bir Singh v. Mukesh Kumar, (2019) 4 SCC 197",
        statuteOrCourt: "Supreme Court of India",
        proposition: "Voluntarily signed blank cheque attracts Section 139 presumption.",
        paragraphRef: 3,
        verified: true,
      },
      {
        id: "cit-ni-2",
        cite: "Sripati Singh v. State of Jharkhand, 2021 SCC OnLine SC 1002",
        statuteOrCourt: "Supreme Court of India",
        proposition: "Security cheque becomes enforceable once debt matures and remains unpaid.",
        paragraphRef: 3,
        verified: true,
      },
      {
        id: "cit-ni-3",
        cite: "Section 274 & Section 395, BNSS 2023",
        statuteOrCourt: "Central Statute (BNSS 2023)",
        proposition: "Summary summons accusation & victim compensation framework.",
        paragraphRef: 2,
        verified: true,
      },
    ],
    similarJudgments: [
      {
        id: "sim-ni-1",
        caseTitle: "Kalamani Tex v. P. Balasubramanian",
        citation: "(2021) 5 SCC 283",
        court: "Supreme Court of India",
        year: 2021,
        matchPercent: 92,
        overlapReason: "Reverse onus standard when signature on cheque is admitted",
      },
      {
        id: "sim-ni-2",
        caseTitle: "Sunil Todi v. State of Gujarat",
        citation: "(2022) 16 SCC 762",
        court: "Supreme Court of India",
        year: 2022,
        matchPercent: 85,
        overlapReason: "Sec 138 maintainability on commercial supply security cheques",
      },
    ],
    translations: {
      hi: {
        overview:
          "परक्राम्य लिखत अधिनियम, 1881 की धारा 138 सहपठित धारा 141 के अंतर्गत ₹18,50,000/- के चेक के 'अपर्याप्त निधि' कारण से अनादरण के विरुद्ध परिवाद।",
        executiveSummary:
          "चेक पर हस्ताक्षर स्वीकार कर लेने के बाद मात्र यह दलील देना कि चेक 'सिक्योरिटी' के तौर पर दिया गया था, परक्राम्य लिखत अधिनियम की धारा 139 की वैधानिक उपधारणा को तब तक खंडित नहीं करता जब तक अभियुक्त ठोस साक्ष्य से यह सिद्ध न करे कि प्रस्तुति की तिथि को कोई विधिक ऋण शेष नहीं था।",
        issuesFramed: [
          "क्या प्रदर्श Ex. CW-1/A पर हस्ताक्षर की स्वीकृति से NI अधिनियम की धारा 118(a) और 139 की वैधानिक उपधारणा लागू हुई।",
          "क्या अभियुक्त संख्या 2 (प्रबंध निदेशक) ने 'सिक्योरिटी चेक' का बचाव लेकर संभावनाओं की प्रबलता पर प्रतिवाद का भार सिद्ध किया।",
        ],
        operativeOrder:
          "अभियुक्त संख्या 1 कंपनी और अभियुक्त संख्या 2 धारा 138 NI अधिनियम के अंतर्गत दोषी ठहराए गए। दंड की मात्रा एवं धारा 395 BNSS मुआवजे पर सुनवाई हेतु मामला सूचीबद्ध।",
        plainEnglishSummary:
          "पटियाला हाउस मजिस्ट्रेट कोर्ट ने ₹18.50 लाख के चेक बाउंस मामले में मेरिडियन लॉजिस्टिक्स और उसके प्रबंध निदेशक को दोषी ठहराया, क्योंकि उनका 'सिक्योरिटी चेक' का बचाव खारिज हो गया।",
        whatThisMeans:
          "एक बार हस्ताक्षर मान लेने पर कानून यह मानता है कि चेक वैध देनदारी के लिए जारी हुआ था। बिना भुगतान का सबूत दिए इसे केवल सिक्योरिटी चेक कहना पर्याप्त नहीं है।",
        keyLegalPoints: [
          {
            title: "हस्ताक्षर की स्वीकृति से धारा 139 की उपधारणा लागू",
            holding:
              "धारा 274 BNSS के तहत आरोप सारांश सुनाए जाने के दौरान हस्ताक्षर स्वीकार करने पर प्रतिवाद का भार अभियुक्त पर आ जाता है।",
          },
          {
            title: "ऋण चुकता होने के प्रमाण के बिना सिक्योरिटी चेक बचाव अमान्य",
            holding:
              "यदि देनदारी परिपक्व होकर बकाया है, तो मूल रूप से सिक्योरिटी के रूप में दिया गया चेक भी धारा 138 NI Act के अंतर्गत दंडनीय है।",
          },
        ],
        nextSteps: [
          "अगली तिथि पर सजा की अवधि और धारा 395 BNSS मुआवजे पर बहस के लिए उपस्थित हों।",
          "अधिकतम मुआवजे हेतु चेक अनादरण तिथि से 9% वार्षिक ब्याज गणना पत्र तैयार रखें।",
        ],
        paragraphs: [
          {
            num: 1,
            heading: "संज्ञान एवं वैधानिक अनुपालन",
            text: "परिवादी ने HDFC बैंक कनॉट प्लेस शाखा का ₹18,50,000/- का चेक क्र. 448912 (दिनांक 10.03.2025) प्रस्तुत किया, जो 14.03.2025 को 'अपर्याप्त निधि' टिप्पणी के साथ वापस हुआ। धारा 138(b) NI Act का मांग नोटिस 30 दिनों के भीतर भेजा व तामील हुआ।",
          },
          {
            num: 2,
            heading: "धारा 274 BNSS के तहत आरोप सारांश",
            text: "भारतीय नागरिक सुरक्षा संहिता, 2023 की धारा 274 के तहत अभियुक्त संख्या 2 को आरोप का सारांश समझाया गया। अभियुक्त ने चेक पर हस्ताक्षर स्वीकार किए तथा दावा किया कि यह 2023 के फ्लीट लीज़ समझौते के तहत खाली सिक्योरिटी चेक था।",
          },
          {
            num: 3,
            heading: "प्रतिलोम दायित्व एवं बीर सिंह सिद्धांत",
            text: "बीर सिंह बनाम मुकेश कुमार निर्णय के अनुसार हस्ताक्षर स्वीकार होने पर धारा 139 NI Act वैध देनदारी की उपधारणा अनिवार्य करती है, भले ही विवरण आदाता द्वारा धारा 20 NI Act के तहत भरे गए हों।",
          },
          {
            num: 4,
            heading: "प्रबंध निदेशक का प्रतिनिधिक दायित्व",
            text: "परिवाद के पैराग्राफ 4 से स्पष्ट है कि अभियुक्त संख्या 2 हस्ताक्षरकर्ता और दैनिक वित्तीय कार्यों के प्रभारी प्रबंध निदेशक थे। पूर्व भुगतान सिद्ध करने के लिए बचाव पक्ष ने कोई बहीखाता या बैंक स्टेटमेंट प्रस्तुत नहीं किया।",
          },
          {
            num: 5,
            heading: "दोषसिद्धि एवं दंड हेतु सूचीबद्ध",
            text: "अभियुक्त संख्या 1 एवं 2 को धारा 138 सहपठित धारा 141 NI Act के अंतर्गत दोषी ठहराया जाता है। धारा 395 BNSS के तहत दंड एवं मुआवजे पर सुनवाई हेतु 48 घंटों में सूचीबद्ध करें।",
          },
        ],
      },
      hinglish: {
        overview:
          "Section 138 read with Section 141 NI Act, 1881 ke under Rs. 18,50,000/- ke cheque dishonour ('Funds Insufficient') ke khilaf criminal complaint.",
        executiveSummary:
          "Court ne hold kiya ki cheque par signature admit karne ke baad sirf yeh bol dena ki woh ek 'security cheque' tha, Section 139 NI Act ki statutory presumption ko rebut nahi karta jab tak accused solid evidence se yeh prove na kare ki presentation date par koi enforceable debt nahi tha.",
        issuesFramed: [
          "Kya Ex. CW-1/A par signature admit hote hi NI Act ki Sections 118(a) aur 139 ki statutory presumption trigger hui.",
          "Kya Accused No. 2 (MD) ne 'security cheque' plea lekar preponderance of probabilities par reverse onus discharge kiya.",
        ],
        operativeOrder:
          "Accused No. 1 company aur Accused No. 2 Section 138 NI Act ke under guilty hold kiye gaye. Quantum of sentence aur Section 395 BNSS compensation par hearing ke liye matter listed.",
        plainEnglishSummary:
          "Patiala House Magistrate Court ne Rs. 18.50 lakh cheque bounce case mein Meridian Logistics aur uske MD ko guilty hold kiya kyunki unka 'security cheque' defence fail ho gaya.",
        whatThisMeans:
          "Jab koi cheque sign karna maan leta hai, tab law presume karta hai ki valid debt ke liye cheque diya gaya tha. Bina repayment proof ke sirf 'security' bolna kaafi nahi hai.",
        keyLegalPoints: [
          {
            title: "Signature Admission se Section 139 Presumption Trigger",
            holding:
              "Section 274 BNSS notice framing par signature admit hote hi evidentiary burden accused par shift ho jata hai.",
          },
          {
            title: "Bina Debt Extinguishment Proof ke Security Cheque Plea Fail",
            holding:
              "Security ke taur par diya gaya cheque bhi Section 138 attract karta hai agar due date par liability unpaid ho.",
          },
        ],
        nextSteps: [
          "Next date par quantum of sentence aur Section 395 BNSS compensation arguments ke liye appear hon.",
          "Dishonour date se 9% p.a. interest calculation sheet ready rakhein.",
        ],
        paragraphs: [
          {
            num: 1,
            heading: "Cognizance & Statutory Compliance",
            text: "Complainant ne HDFC Bank Connaught Place ka Rs. 18,50,000/- ka cheque No. 448912 (10.03.2025) present kiya jo 14.03.2025 ko 'Funds Insufficient' ke saath return hua. Section 138(b) NI Act demand notice 30 days mein bhej kar serve hua.",
          },
          {
            num: 2,
            heading: "Section 274 BNSS ke Under Notice Framing",
            text: "BNSS, 2023 ki Section 274 ke under Accused No. 2 ko substance of accusation explain kiya gaya. Accused ne signature admit kiya aur kaha ki yeh 2023 fleet lease agreement ke under blank security cheque tha.",
          },
          {
            num: 3,
            heading: "Reverse Onus & Bir Singh Principle",
            text: "Bir Singh v. Mukesh Kumar follow karte hue signature admit hone par Section 139 NI Act valid enforceable debt ki presumption mandate karti hai, chahe particulars payee ne Section 20 NI Act se fill kiye hon.",
          },
          {
            num: 4,
            heading: "Managing Director ki Vicarious Liability",
            text: "Complaint ke Para 4 se sabit hai ki Accused No. 2 signatory aur day-to-day finance ke in-charge MD the. Defence ne debt discharge prove karne ke liye koi ledger ya bank statement produce nahi kiya.",
          },
          {
            num: 5,
            heading: "Conviction & Listing for Sentence",
            text: "Accused No. 1 aur Accused No. 2 ko Section 138 read with 141 NI Act ke under convict kiya jata hai. Section 395 BNSS compensation aur sentence par 48 hours ke andar hearing ke liye list karein.",
          },
        ],
      },
    },
  },
  {
    id: "kabl01-007312-2025",
    cnrNumber: "KABL01-007312-2025",
    caseNumber: "O.S. 3194/2025",
    title: "Smt. Meenakshi Deshpande v. Bengaluru Urban Estates Developers",
    petitioner: "Smt. Meenakshi Deshpande",
    respondent: "Bengaluru Urban Estates Developers & Ors.",
    courtName: "XII Additional City Civil & Sessions Judge (CCH-27)",
    district: "City Civil Court, Bengaluru",
    state: "Karnataka",
    division: "Civil",
    presidingOfficer: "Smt. Rohini Kulkarni, KSJS",
    judgmentDate: daysAgoIstDate(4, baseMs),
    pageCount: 41,
    readTimeSavedMins: 56,
    status: "Citations Verified",
    outcome: "Allowed",
    legalBrief: {
      overview:
        "Suit for permanent injunction and declaration of title in respect of residential site No. 48, Yelahanka Hobli, challenging unilateral cancellation of registered Sale Deed via an unregistered rectification instrument.",
      issuesFramed: [
        "Whether a registered Sale Deed transferring absolute title under Section 54 of the Transfer of Property Act, 1882 can be unilaterally cancelled by a developer.",
        "Whether suit for bare injunction without seeking cancellation of a void ab initio unilateral deed is maintainable.",
      ],
      ratioDecidendi:
        "A unilateral cancellation deed executed without the consent of the purchaser is void ab initio and non-est in law; the true owner in settled possession need not seek formal cancellation under Section 31 of the Specific Relief Act, 1963.",
      operativeOrder:
        "Suit decreed with costs. Defendants permanently restrained from interfering with Plaintiff's peaceful possession; Sub-Registrar directed to note cancellation entry as void.",
    },
    plainEnglish: {
      summary:
        "The Bengaluru City Civil Court protected Smt. Deshpande's ownership of her Yelahanka residential plot, holding that a builder cannot unilaterally cancel a registered Sale Deed.",
      whatThisMeans:
        "Once property is sold through a registered Sale Deed, only a civil court or both parties together can cancel it. A one-sided cancellation deed has zero legal validity.",
      nextSteps: [
        "Serve certified copy of decree on the Sub-Registrar, Yelahanka for encumbrance certificate update.",
        "File caveated objection if Defendant moves High Court appeal.",
      ],
    },
    paragraphs: [
      {
        num: 1,
        heading: "Title & Possession Pleadings",
        text: "Plaintiff purchased Schedule 'A' property under registered Sale Deed dated 18.06.2019 (Doc. No. YLH-1-02411) for valuable consideration of Rs. 64,00,000/-, followed by BBMP Khata mutation and continuous payment of property tax.",
      },
      {
        num: 2,
        heading: "Unilateral Cancellation Attempt",
        text: "On 11.01.2025, Defendant No. 1 unilaterally presented a 'Deed of Cancellation' alleging shortfall in development charges. Relying on Satya Pal Anand v. State of M.P., this Court holds that a registering officer cannot register a unilateral revocation of a bilateral conveyance.",
        highlights: [
          {
            phrase: "registering officer cannot register a unilateral revocation of a bilateral conveyance",
            note: "Void ab initio under Satya Pal Anand & Sec 54 TPA.",
            pointId: "lp-civ-1",
          },
        ],
      },
      {
        num: 3,
        heading: "Maintainability Under Anathula Sudhakar",
        text: "Since the unilateral instrument is non-est in the eye of law and Plaintiff remains in settled physical possession evidenced by BESCOM meter records and compound wall construction, a cloud is not cast so as to bar relief under Section 38 of the Specific Relief Act, 1963.",
        highlights: [
          {
            phrase: "unilateral instrument is non-est in the eye of law",
            note: "Distinguishes Anathula Sudhakar cloud-on-title rule.",
            pointId: "lp-civ-2",
          },
        ],
      },
      {
        num: 4,
        heading: "Operative Injunction & Registry Intimation",
        text: "Defendants are perpetually restrained from dispossessing the Plaintiff or creating third-party encumbrances over Schedule 'A' property. Costs of Rs. 45,000/- awarded.",
      },
    ],
    legalPoints: [
      {
        id: "lp-civ-1",
        title: "Unilateral Cancellation of Registered Sale Deed is Void",
        holding:
          "Transfer of immovable property under Section 54 TPA is irreversible by one party alone; only a competent civil court under Section 31 SRA can annul it.",
        paragraphRefs: [2],
        tag: "Ratio Decidendi",
      },
      {
        id: "lp-civ-2",
        title: "Settled Possession Protects Injunction Suit",
        holding:
          "Where impugned document is void ab initio, suit for declaration and perpetual injunction is maintainable without ad valorem cancellation fee.",
        paragraphRefs: [3],
        tag: "Procedural Finding",
      },
    ],
    citations: [
      {
        id: "cit-civ-1",
        cite: "Satya Pal Anand v. State of M.P., (2016) 10 SCC 767",
        statuteOrCourt: "Supreme Court of India",
        proposition: "Unilateral cancellation of registered sale deed cannot be accepted by Sub-Registrar.",
        paragraphRef: 2,
        verified: true,
      },
      {
        id: "cit-civ-2",
        cite: "Anathula Sudhakar v. P. Buchi Reddy, (2008) 4 SCC 594",
        statuteOrCourt: "Supreme Court of India",
        proposition: "Scope of injunction versus declaration when title cloud arises.",
        paragraphRef: 3,
        verified: true,
      },
    ],
    similarJudgments: [
      {
        id: "sim-civ-1",
        caseTitle: "Thota Ganga Laxmi v. Govt. of Andhra Pradesh",
        citation: "(2010) 15 SCC 207",
        court: "Supreme Court of India",
        year: 2010,
        matchPercent: 95,
        overlapReason: "Voidness of unilateral cancellation deed under Registration Act",
      },
    ],
    translations: {
      hi: {
        overview:
          "येलहंका होबली के आवासीय भूखंड संख्या 48 के संबंध में स्थायी निषेधाज्ञा एवं स्वत्व घोषणा का वाद, जिसमें अपंजीकृत शुद्धि-पत्र के माध्यम से पंजीकृत विक्रय विलेख के एकतरफा निरस्तीकरण को चुनौती दी गई।",
        executiveSummary:
          "क्रेता की सहमति के बिना निष्पादित एकतरफा निरस्तीकरण विलेख (Unilateral Cancellation Deed) प्रारंभ से ही शून्य (void ab initio) है; वास्तविक कब्जेदार स्वामी को विशिष्ट अनुतोष अधिनियम की धारा 31 के तहत औपचारिक निरस्तीकरण मांगने की आवश्यकता नहीं है।",
        issuesFramed: [
          "क्या संपत्ति अंतरण अधिनियम, 1882 की धारा 54 के अंतर्गत पूर्ण स्वामित्व अंतरित करने वाले पंजीकृत विक्रय विलेख को बिल्डर द्वारा एकतरफा रद्द किया जा सकता है।",
          "क्या प्रारंभ से शून्य एकतरफा विलेख को रद्द कराने की प्रार्थना किए बिना केवल निषेधाज्ञा का वाद पोषणीय है।",
        ],
        operativeOrder:
          "वाद व्यय सहित डिक्री किया गया। प्रतिवादियों को वादी के शांतिपूर्ण कब्जे में हस्तक्षेप करने से स्थायी रूप से रोका गया; उप-निबंधक को निरस्तीकरण प्रविष्टि को शून्य अंकित करने का निर्देश।",
        plainEnglishSummary:
          "बेंगलुरु सिटी सिविल कोर्ट ने श्रीमती देशपांडे के येलहंका प्लॉट के मालिकाना हक की रक्षा करते हुए निर्णय दिया कि बिल्डर पंजीकृत विक्रय विलेख को एकतरफा रद्द नहीं कर सकता।",
        whatThisMeans:
          "एक बार पंजीकृत सेल डीड से संपत्ति बिक जाने के बाद केवल सक्षम सिविल न्यायालय या दोनों पक्ष मिलकर ही उसे रद्द कर सकते हैं; एकतरफा रद्दीकरण विधिक रूप से शून्य है।",
        keyLegalPoints: [
          {
            title: "पंजीकृत विक्रय विलेख का एकतरफा निरस्तीकरण शून्य",
            holding:
              "संपत्ति अंतरण अधिनियम की धारा 54 के तहत स्वामित्व अंतरण को कोई एक पक्ष अकेले वापस नहीं ले सकता।",
          },
          {
            title: "स्थापित कब्जे से निषेधाज्ञा वाद पोषणीय",
            holding:
              "जब विवादित दस्तावेज प्रारंभ से शून्य हो, तो स्थायी निषेधाज्ञा और घोषणा का वाद बिना अतिरिक्त शुल्क के पोषणीय है।",
          },
        ],
        nextSteps: [
          "एनकम्ब्रेंस सर्टिफिकेट अपडेट हेतु डिक्री की प्रमाणित प्रति उप-निबंधक, येलहंका को तामील करें।",
          "यदि प्रतिवादी उच्च न्यायालय में अपील करे तो कैविएट आपत्ति तैयार रखें।",
        ],
        paragraphs: [
          {
            num: 1,
            heading: "स्वत्व एवं कब्जे के अभिवचन",
            text: "वादी ने अनुसूची 'A' संपत्ति को दिनांक 18.06.2019 के पंजीकृत विक्रय विलेख (दस्तावेज क्र. YLH-1-02411) द्वारा ₹64,00,000/- के प्रतिफल में क्रय किया, जिसके पश्चात BBMP खाता नामांतरण और निरंतर संपत्ति कर भुगतान हुआ।",
          },
          {
            num: 2,
            heading: "एकतरफा निरस्तीकरण का प्रयास",
            text: "11.01.2025 को प्रतिवादी संख्या 1 ने विकास शुल्क में कमी का आरोप लगाते हुए एकतरफा 'निरस्तीकरण विलेख' प्रस्तुत किया। सत्य पाल आनंद बनाम म.प्र. राज्य के अनुसार निबंधक अधिकारी द्विपक्षीय अंतरण का एकतरफा निरस्तीकरण पंजीकृत नहीं कर सकता।",
          },
          {
            num: 3,
            heading: "अनाथुला सुधाकर सिद्धांत के तहत पोषणीयता",
            text: "चूँकि एकतरफा विलेख विधि की दृष्टि में अस्तित्वहीन है तथा BESCOM मीटर और चारदीवारी से वादी का स्थापित भौतिक कब्जा सिद्ध है, अतः विशिष्ट अनुतोष अधिनियम की धारा 38 के तहत अनुतोष वर्जित नहीं है।",
          },
          {
            num: 4,
            heading: "प्रवर्तन निषेधाज्ञा एवं रजिस्ट्री सूचना",
            text: "प्रतिवादियों को वादी को बेदखल करने या अनुसूची 'A' संपत्ति पर तृतीय-पक्ष भार सृजित करने से स्थायी रूप से रोका जाता है। ₹45,000/- वाद व्यय स्वीकृत।",
          },
        ],
      },
      hinglish: {
        overview:
          "Yelahanka Hobli ke residential site No. 48 ke liye permanent injunction aur title declaration suit, jisme unregistered rectification ke zariye registered Sale Deed ki unilateral cancellation ko challenge kiya gaya.",
        executiveSummary:
          "Purchaser ki consent ke bina execute ki gayi unilateral cancellation deed void ab initio (shuru se hi null & void) hoti hai; settled possession wale true owner ko Section 31 Specific Relief Act ke under formal cancellation seek karne ki zaroorat nahi hai.",
        issuesFramed: [
          "Kya Section 54 Transfer of Property Act ke under absolute title transfer karne wali registered Sale Deed developer akele cancel kar sakta hai.",
          "Kya void ab initio unilateral deed ka cancellation maange bina bare injunction suit maintainable hai.",
        ],
        operativeOrder:
          "Suit costs ke saath decree kiya gaya. Defendants ko Plaintiff ke peaceful possession mein interfere karne se permanently roka gaya; Sub-Registrar ko cancellation entry void mark karne ka direction.",
        plainEnglishSummary:
          "Bengaluru City Civil Court ne Smt. Deshpande ke Yelahanka residential plot ki ownership protect ki aur clear kiya ki builder akela registered Sale Deed cancel nahi kar sakta.",
        whatThisMeans:
          "Ek baar registered Sale Deed se property transfer ho jaye toh sirf civil court ya dono parties milkar hi use cancel kar sakti hain; one-sided cancellation deed legally zero value rakhti hai.",
        keyLegalPoints: [
          {
            title: "Registered Sale Deed ka Unilateral Cancellation Void",
            holding:
              "Section 54 TPA ke under immovable property transfer ek party akeli reverse nahi kar sakti.",
          },
          {
            title: "Settled Possession se Injunction Suit Maintainable",
            holding:
              "Jab impugned document void ab initio ho, tab declaration aur perpetual injunction suit bina ad valorem cancellation fee ke maintainable hai.",
          },
        ],
        nextSteps: [
          "Encumbrance certificate update karne ke liye Sub-Registrar, Yelahanka ko decree ki certified copy serve karein.",
          "Agar Defendant High Court appeal file kare toh caveat objection ready rakhein.",
        ],
        paragraphs: [
          {
            num: 1,
            heading: "Title & Possession Pleadings",
            text: "Plaintiff ne Schedule 'A' property 18.06.2019 ki registered Sale Deed (YLH-1-02411) se Rs. 64,00,000/- mein kharidi, jiske baad BBMP Khata mutation aur regular property tax payment hua.",
          },
          {
            num: 2,
            heading: "Unilateral Cancellation Attempt",
            text: "11.01.2025 ko Defendant No. 1 ne development charges ki kami batakar ek 'Deed of Cancellation' unilaterally present ki. Satya Pal Anand v. State of M.P. ke mutabik registering officer unilateral revocation register nahi kar sakta.",
          },
          {
            num: 3,
            heading: "Anathula Sudhakar ke Under Maintainability",
            text: "Kyunki unilateral instrument non-est hai aur BESCOM meter va compound wall se Plaintiff ka settled physical possession prove hai, Section 38 Specific Relief Act ke under relief bar nahi hota.",
          },
          {
            num: 4,
            heading: "Operative Injunction & Registry Intimation",
            text: "Defendants ko Plaintiff ko dispossess karne ya Schedule 'A' par third-party encumbrance banane se permanently restrain kiya jata hai. Rs. 45,000/- costs awarded.",
          },
        ],
      },
    },
  },
  {
    id: "mhpu01-009210-2025",
    cnrNumber: "MHPU01-009210-2025",
    caseNumber: "MACP 742/2025",
    title: "Smt. Sunita Madhukar Pawar & Ors. v. Maharashtra State Road Transport Corp.",
    petitioner: "Smt. Sunita Madhukar Pawar & 2 Ors.",
    respondent: "MSRTC & New India Assurance Co. Ltd.",
    courtName: "Motor Accident Claims Tribunal (MACT)-03, Pune",
    district: "Shivajinagar, Pune",
    state: "Maharashtra",
    division: "MACT",
    presidingOfficer: "Sh. D. V. Deshmukh, DJ-3 & MACT Member",
    judgmentDate: daysAgoIstDate(6, baseMs),
    pageCount: 27,
    readTimeSavedMins: 38,
    status: "Needs Review",
    outcome: "Award Passed",
    legalBrief: {
      overview:
        "Claim petition under Section 166 of the Motor Vehicles Act, 1988 arising from fatal highway collision near Chakan MIDC; tribunal assessed future prospects and consortium under Pranay Sethi guidelines.",
      issuesFramed: [
        "Whether deceased contributed to the accident on account of non-wearing of ISI helmet.",
        "Computation of just compensation under Section 168 MV Act applying Sarla Verma multiplier and Pranay Sethi future prospects.",
      ],
      ratioDecidendi:
        "Contributory negligence cannot be presumed merely from absence of a helmet unless proven to be the proximate cause of the fatal head injury; 40% future prospects apply to salaried victims aged 34.",
      operativeOrder:
        "Claim allowed for Rs. 29,84,000/- with 7.5% simple interest per annum from filing date, apportioned 60:20:20 between widow and minor children.",
    },
    plainEnglish: {
      summary:
        "The Pune MACT awarded Rs. 29.84 lakhs with 7.5% interest to the family of a 34-year-old engineer killed in a highway collision with an MSRTC bus.",
      whatThisMeans:
        "The insurance company's argument to cut compensation by 25% for contributory negligence was rejected because the bus crossed into the wrong lane.",
      nextSteps: [
        "Verify insurer deposit compliance within 45 days.",
        "Submit minor children's nationalized bank FD details per apportionment order.",
      ],
    },
    paragraphs: [
      {
        num: 1,
        heading: "Rash & Negligent Driving Finding",
        text: "Spot panchnama Ex. 28 and eyewitness CW-2 prove the offending MSRTC bus swerved across the median strip on Pune-Nashik Highway. Plea of contributory negligence is unsubstantiated.",
      },
      {
        num: 2,
        heading: "Multiplier & Future Prospects",
        text: "Deceased was aged 34 years earning Rs. 16,500/- per month net. Applying National Insurance Co. Ltd. v. Pranay Sethi, 40% future prospects are added and multiplier of 16 applied after 1/3rd deduction towards personal expenses.",
        highlights: [
          {
            phrase: "40% future prospects are added and multiplier of 16 applied",
            note: "Strict adherence to Pranay Sethi & Sarla Verma matrix.",
            pointId: "lp-mact-1",
          },
        ],
      },
      {
        num: 3,
        heading: "Consortium & Apportionment",
        text: "Spousal and parental consortium awarded @ Rs. 48,400/- per claimant after 10% triennial enhancement under Pranay Sethi, alongside Rs. 18,150/- each for funeral expenses and loss of estate.",
      },
    ],
    legalPoints: [
      {
        id: "lp-mact-1",
        title: "Pranay Sethi 40% Future Prospects & 10% Triennial Enhancement",
        holding:
          "Conventional heads (consortium, loss of estate, funeral) stand enhanced by 10% every three years since 2017.",
        paragraphRefs: [2, 3],
        tag: "Operative Relief",
      },
    ],
    citations: [
      {
        id: "cit-mact-1",
        cite: "National Insurance Co. Ltd. v. Pranay Sethi, (2017) 16 SCC 680",
        statuteOrCourt: "Supreme Court of India (Constitution Bench)",
        proposition: "Standardized future prospects and conventional heads computation.",
        paragraphRef: 2,
        verified: true,
      },
      {
        id: "cit-mact-2",
        cite: "Mohammed Siddique v. National Insurance Co., (2020) 3 SCC 57",
        statuteOrCourt: "Supreme Court of India",
        proposition: "Violation of traffic rule alone does not establish contributory negligence without causal nexus.",
        paragraphRef: 1,
        verified: false,
      },
    ],
    similarJudgments: [
      {
        id: "sim-mact-1",
        caseTitle: "Magma General Insurance v. Nanu Ram",
        citation: "(2018) 18 SCC 130",
        court: "Supreme Court of India",
        year: 2018,
        matchPercent: 89,
        overlapReason: "Parental & filial consortium entitlement for minor dependents",
      },
    ],
    translations: {
      hi: {
        overview:
          "चाकन MIDC के पास घातक राजमार्ग दुर्घटना से उत्पन्न मोटर वाहन अधिनियम, 1988 की धारा 166 के अंतर्गत दावा याचिका; अधिकरण ने प्रणय सेठी दिशानिर्देशों के तहत भावी आय और कंसोर्टियम का आकलन किया।",
        executiveSummary:
          "केवल हेलमेट न पहनने मात्र से अंशदायी लापरवाही (Contributory Negligence) तब तक नहीं मानी जा सकती जब तक यह सिद्ध न हो कि वही घातक चोट का प्रत्यक्ष कारण था; 34 वर्षीय वेतनभोगी मृतक पर प्रणय सेठी सिद्धांत के अनुसार 40% भविष्य की संभावनाएं लागू होती हैं।",
        issuesFramed: [
          "क्या ISI हेलमेट न पहनने के कारण दुर्घटना में मृतक का अंशदायी योगदान था।",
          "सरला वर्मा गुणक और प्रणय सेठी भावी संभावनाएं लागू कर धारा 168 MV अधिनियम के तहत उचित मुआवजे की गणना।",
        ],
        operativeOrder:
          "दावा याचिका ₹29,84,000/- के लिए दाखिल तिथि से 7.5% वार्षिक साधारण ब्याज सहित स्वीकृत, जिसे विधवा और नाबालिग बच्चों के बीच 60:20:20 अनुपात में विभाजित किया गया।",
        plainEnglishSummary:
          "पुणे MACT ने MSRTC बस दुर्घटना में मृतक 34 वर्षीय इंजीनियर के परिवार को 7.5% ब्याज सहित ₹29.84 लाख का मुआवजा स्वीकृत किया।",
        whatThisMeans:
          "बीमा कंपनी की मुआवजे में 25% कटौती की मांग खारिज कर दी गई क्योंकि बस गलत लेन में घुसकर टकराई थी।",
        keyLegalPoints: [
          {
            title: "प्रणय सेठी 40% भावी आय एवं 10% त्रिवार्षिक वृद्धि",
            holding:
              "कंसोर्टियम, अंतिम संस्कार और संपदा हानि जैसे पारंपरिक शीर्षकों में 2017 से प्रत्येक तीन वर्ष में 10% वृद्धि लागू है।",
          },
        ],
        nextSteps: [
          "45 दिनों के भीतर बीमा कंपनी द्वारा राशि जमा करने का अनुपालन जांचें।",
          "विभाजन आदेश के अनुसार नाबालिग बच्चों के राष्ट्रीयकृत बैंक FD विवरण जमा करें।",
        ],
        paragraphs: [
          {
            num: 1,
            heading: "उतावलेपन एवं लापरवाही से वाहन चलाने का निष्कर्ष",
            text: "स्थल पंचनामा Ex. 28 और प्रत्यक्षदर्शी CW-2 से सिद्ध है कि MSRTC बस पुणे-नासिक राजमार्ग पर डिवाइडर पार कर गलत लेन में आई। अंशदायी लापरवाही की दलील अप्रमाणित है।",
          },
          {
            num: 2,
            heading: "गुणक एवं भविष्य की संभावनाएं",
            text: "मृतक की आयु 34 वर्ष और शुद्ध मासिक आय ₹16,500/- थी। प्रणय सेठी सिद्धांत के अनुसार 40% भावी आय जोड़कर तथा 1/3 व्यक्तिगत व्यय घटाकर 16 का गुणक लागू किया गया।",
          },
          {
            num: 3,
            heading: "कंसोर्टियम एवं विभाजन",
            text: "प्रणय सेठी के अनुसार 10% त्रिवार्षिक वृद्धि के बाद प्रति दावेदार ₹48,400/- कंसोर्टियम तथा अंतिम संस्कार व संपदा हानि के लिए ₹18,150/- प्रत्येक प्रदान किए गए।",
          },
        ],
      },
      hinglish: {
        overview:
          "Chakan MIDC ke paas fatal highway collision se uthi Section 166 Motor Vehicles Act claim petition; tribunal ne Pranay Sethi guidelines ke mutabik future prospects aur consortium assess kiya.",
        executiveSummary:
          "Sirf helmet na pehenne se contributory negligence presume nahi ki ja sakti jab tak woh fatal injury ka proximate cause prove na ho; 34-year-old salaried victim ke case mein Pranay Sethi guidelines ke according 40% future prospects apply hote hain.",
        issuesFramed: [
          "Kya ISI helmet na pehenne se deceased ne accident mein contributory negligence ki.",
          "Sarla Verma multiplier aur Pranay Sethi future prospects lagakar Section 168 MV Act ke under just compensation calculation.",
        ],
        operativeOrder:
          "Claim Rs. 29,84,000/- ke liye filing date se 7.5% simple interest per annum ke saath allowed, widow aur minor children ke beech 60:20:20 mein apportioned.",
        plainEnglishSummary:
          "Pune MACT ne MSRTC bus collision mein jaan gawane wale 34-year-old engineer ki family ko Rs. 29.84 lakh plus 7.5% interest ka award pass kiya.",
        whatThisMeans:
          "Insurance company ki 25% compensation cut ki argument reject ho gayi kyunki offending bus wrong lane mein aakar takrayi thi.",
        keyLegalPoints: [
          {
            title: "Pranay Sethi 40% Future Prospects & 10% Enhancement",
            holding:
              "Conventional heads (consortium, loss of estate, funeral) par har 3 saal mein 10% triennial enhancement apply hota hai.",
          },
        ],
        nextSteps: [
          "45 days ke andar insurer deposit compliance verify karein.",
          "Apportionment order ke mutabik minor children ke nationalized bank FD details submit karein.",
        ],
        paragraphs: [
          {
            num: 1,
            heading: "Rash & Negligent Driving Finding",
            text: "Spot panchnama Ex. 28 aur eyewitness CW-2 prove karte hain ki MSRTC bus Pune-Nashik Highway par median strip cross karke aayi. Contributory negligence ka plea prove nahi hua.",
          },//I was here this project was done within a constrained time period i appreciate you
          {
            num: 2,
            heading: "Multiplier & Future Prospects",
            text: "Deceased ki age 34 years aur net income Rs. 16,500/- per month thi. Pranay Sethi lagate hue 40% future prospects add kiye gaye aur 1/3rd deduction ke baad 16 ka multiplier laga.",
          },
          {
            num: 3,
            heading: "Consortium & Apportionment",
            text: "Pranay Sethi ke 10% triennial enhancement ke saath har claimant ko Rs. 48,400/- spousal/parental consortium aur funeral va loss of estate ke liye Rs. 18,150/- each mile.",
          },
        ],
      },
    },
  },
  {
    id: "dlsd03-003109-2025",
    cnrNumber: "DLSD03-003109-2025",
    caseNumber: "HMA 918/2025",
    title: "Dr. Ananya Chatterjee v. Sidharth Malhotra",
    petitioner: "Dr. Ananya Chatterjee",
    respondent: "Sidharth Malhotra",
    courtName: "Principal Judge, Family Court, South District",
    district: "Saket Courts, South Delhi",
    state: "Delhi",
    division: "Family",
    presidingOfficer: "Ms. Kavita Bansal, DHJS",
    judgmentDate: daysAgoIstDate(8, baseMs),
    pageCount: 19,
    readTimeSavedMins: 28,
    status: "Citations Verified",
    outcome: "Allowed",
    legalBrief: {
      overview:
        "Application under Section 24 of the Hindu Marriage Act, 1955 seeking pendente lite maintenance and litigation expenses, evaluated on Rajnesh v. Neha income affidavits.",
      issuesFramed: [
        "Assessment of disposable income of Respondent hiding earnings behind closely held consultancy.",
        "Effect of Petitioner's own qualified medical practice on interim maintenance entitlement.",
      ],
      ratioDecidendi:
        "A spouse's modest independent earning does not disentitle her from maintenance commensurate with the matrimonial standard of living where stark disparity is established through bank credit-card expenditure.",
      operativeOrder:
        "Interim maintenance of Rs. 55,000/- per month awarded from date of application plus Rs. 35,000/- one-time litigation expenses.",
    },
    plainEnglish: {
      summary:
        "The Saket Family Court granted Rs. 55,000/month interim maintenance to Dr. Ananya Chatterjee after finding her husband's declared income contradicted his lifestyle and credit card statements.",
      whatThisMeans:
        "Simply earning a modest salary does not block a spouse from getting support to maintain the same standard of living enjoyed during the marriage.",
      nextSteps: [
        "Track monthly ECS transfer due by the 7th of each month.",
        "Adjust arrears from date of application within 60 days.",
      ],
    },
    paragraphs: [
      {
        num: 1,
        heading: "Rajnesh v. Neha Disclosure Analysis",
        text: "Both parties filed affidavits of assets and liabilities in terms of Rajnesh v. Neha. While Respondent declared monthly drawings of Rs. 42,000/-, subpoenaed HDFC credit card statements revealed recurring international travel and club outlays exceeding Rs. 1,90,000/- monthly.",
        highlights: [
          {
            phrase: "subpoenaed HDFC credit card statements revealed recurring international travel",
            note: "Imputed income assessment overrides suppressed ITR.",
            pointId: "lp-fam-1",
          },
        ],
      },
      {
        num: 2,
        heading: "Standard of Living Parity",
        text: "Following Shailja v. Khobbanna, mere capacity to earn or a junior residency stipend of Rs. 48,000/- does not bar pendente lite parity under Section 24 HMA. Interim maintenance fixed at Rs. 55,000/- per month.",
      },
    ],
    legalPoints: [
      {
        id: "lp-fam-1",
        title: "Lifestyle & Bank Statements Override Artificially Depressed ITRs",
        holding:
          "Family Court may draw adverse inference under Section 119 BSA where credit card spending contradicts disclosed salary.",
        paragraphRefs: [1],
        tag: "Evidentiary Ruling",
      },
    ],
    citations: [
      {
        id: "cit-fam-1",
        cite: "Rajnesh v. Neha, (2021) 2 SCC 324",
        statuteOrCourt: "Supreme Court of India",
        proposition: "Mandatory standardized financial disclosure affidavit and arrears from application date.",
        paragraphRef: 1,
        verified: true,
      },
    ],
    similarJudgments: [
      {
        id: "sim-fam-1",
        caseTitle: "Kiran Jyot Maini v. Anish Pramod Patel",
        citation: "2024 SCC OnLine SC 1724",
        court: "Supreme Court of India",
        year: 2024,
        matchPercent: 91,
        overlapReason: "Lifestyle assessment & matrimonial parity factors",
      },
    ],
    translations: {
      hi: {
        overview:
          "हिंदू विवाह अधिनियम, 1955 की धारा 24 के तहत वादकालीन भरण-पोषण एवं मुकदमेबाजी खर्च की मांग हेतु आवेदन, जिसका मूल्यांकन रजनेश बनाम नेहा आय शपथ-पत्रों पर किया गया।",
        executiveSummary:
          "जीवनसाथी की मामूली स्वतंत्र आय उसे वैवाहिक जीवन स्तर के अनुरूप भरण-पोषण पाने से वंचित नहीं करती, विशेषकर जब बैंक व क्रेडिट कार्ड व्यय से आय में भारी असमानता सिद्ध हो।",
        issuesFramed: [
          "निकटवर्ती कंसल्टेंसी के पीछे कमाई छिपाने वाले प्रतिवादी की वास्तविक व्यय-योग्य आय का आकलन।",
          "याचिकाकर्ता की स्वयं की चिकित्सीय प्रैक्टिस का अंतरिम भरण-पोषण के अधिकार पर प्रभाव।",
        ],
        operativeOrder:
          "आवेदन तिथि से ₹55,000/- प्रतिमाह अंतरिम भरण-पोषण तथा ₹35,000/- एकमुश्त मुकदमा खर्च स्वीकृत।",
        plainEnglishSummary:
          "साकेत फैमिली कोर्ट ने डॉ. अनन्या चटर्जी को ₹55,000 प्रतिमाह अंतरिम भरण-पोषण स्वीकृत किया, क्योंकि पति के क्रेडिट कार्ड खर्च उनकी घोषित आय से कहीं अधिक थे।",
        whatThisMeans:
          "कम वेतन या शुरुआती स्टाइपेंड कमाना किसी पति/पत्नी को विवाह के दौरान मिलने वाले जीवन स्तर के अनुरूप भरण-पोषण के अधिकार से नहीं रोकता।",
        keyLegalPoints: [
          {
            title: "जीवनशैली व बैंक स्टेटमेंट का कम दिखाए गए ITR पर प्रभाव",
            holding:
              "जब क्रेडिट कार्ड व्यय घोषित वेतन से मेल न खाए, तो फैमिली कोर्ट धारा 119 BSA के तहत प्रतिकूल निष्कर्ष निकाल सकती है।",
          },
        ],
        nextSteps: [
          "प्रत्येक माह की 7 तारीख तक होने वाले मासिक ECS ट्रांसफर पर नज़र रखें।",
          "60 दिनों के भीतर आवेदन तिथि से बकाया राशि का समायोजन सुनिश्चित करें।",
        ],
        paragraphs: [
          {
            num: 1,
            heading: "रजनेश बनाम नेहा वित्तीय प्रकटीकरण विश्लेषण",
            text: "दोनों पक्षों ने रजनेश बनाम नेहा के अनुसार परिसंपत्तियों व देनदारियों के शपथ-पत्र दाखिल किए। जहाँ प्रतिवादी ने ₹42,000/- मासिक आहरण घोषित किया, वहीं समन किए गए HDFC क्रेडिट कार्ड विवरण से ₹1,90,000/- प्रतिमाह से अधिक की अंतरराष्ट्रीय यात्रा व क्लब व्यय सामने आए।",
          },
          {
            num: 2,
            heading: "जीवन स्तर की समानता",
            text: "शैलजा बनाम खोब्बन्ना का अनुसरण करते हुए, मात्र कमाने की क्षमता या ₹48,000/- का जूनियर रेजीडेंसी स्टाइपेंड धारा 24 HMA के अंतर्गत समानता को नहीं रोकता। ₹55,000/- प्रतिमाह अंतरिम भरण-पोषण निर्धारित।",
          },
        ],
      },
      hinglish: {
        overview:
          "Section 24 Hindu Marriage Act, 1955 ke under pendente lite maintenance aur litigation expenses ki application, jo Rajnesh v. Neha income affidavits par evaluate ki gayi.",
        executiveSummary:
          "Spouse ki modest independent earning unhe matrimonial standard of living ke hisaab se maintenance paane se disentitle nahi karti jab credit-card aur bank expenditure se stark income disparity prove ho rahi ho.",
        issuesFramed: [
          "Closely held consultancy ke peeche income chhipane wale Respondent ki actual disposable income ka assessment.",
          "Petitioner ki apni qualified medical practice ka interim maintenance entitlement par asar.",
        ],
        operativeOrder:
          "Application date se Rs. 55,000/- per month interim maintenance plus Rs. 35,000/- one-time litigation expenses awarded.",
        plainEnglishSummary:
          "Saket Family Court ne Dr. Ananya Chatterjee ko Rs. 55,000/month interim maintenance grant kiya kyunki husband ke credit card statements unki declared ITR income ko contradict kar rahe the.",
        whatThisMeans:
          "Sirf ek modest stipend ya salary earn karna spouse ko marriage ke dauran enjoy kiye gaye lifestyle parity ke maintenance se nahi rok sakta.",
        keyLegalPoints: [
          {
            title: "Lifestyle & Bank Statements Override Depressed ITRs",
            holding:
              "Jab credit card spending disclosed salary se match na kare, Family Court Section 119 BSA ke under adverse inference draw kar sakti hai.",
          },
        ],
        nextSteps: [
          "Har mahine ki 7th tak aane wale monthly ECS transfer ko track karein.",
          "60 days ke andar application date se arrears adjust karwayein.",
        ],
        paragraphs: [
          {
            num: 1,
            heading: "Rajnesh v. Neha Disclosure Analysis",
            text: "Dono parties ne Rajnesh v. Neha ke mutabik assets and liabilities affidavits file kiye. Respondent ne Rs. 42,000/- monthly income dikhayi jabki subpoenaed HDFC credit card statements mein Rs. 1,90,000/- se zyada monthly travel aur club spends dikhe.",
          },
          {
            num: 2,
            heading: "Standard of Living Parity",
            text: "Shailja v. Khobbanna follow karte hue, sirf earning capacity ya Rs. 48,000/- junior residency stipend Section 24 HMA parity ko bar nahi karta. Rs. 55,000/- per month maintenance fixed.",
          },
        ],
      },
    },
  },
];
}

export const MOCK_JUDGMENTS = buildMockJudgments();

export function buildMockHearings(baseMs = Date.now()) {
  return [
  {
    id: "hr-1",
    judgmentId: "dlnd02-011904-2025",
    caseNumber: "CC NI ACT 1842/2025",
    caseTitle: "Raghavendra Singhania v. Meridian Logistics",
    courtName: "Patiala House Courts, JMFC (NI Act)-02",
    courtRoom: "Room 14, Ground Floor",
    purpose: "Arguments on Sentence & Sec 395 BNSS Compensation",
    scheduledAt: addHoursIso(5, baseMs),
    presidingOfficer: "Ms. Vasundhara Nair, DJS",
    stage: "Orders",
    isUrgent48h: true,
  },
  {
    id: "hr-2",
    judgmentId: "dlct01-004821-2025",
    caseNumber: "CS (COMM) 412/2025",
    caseTitle: "Kaveri Precision Tools v. Northstar Infra",
    courtName: "Tis Hazari Courts, DJ (Commercial)-04",
    courtRoom: "Room 309, Central Wing",
    purpose: "Draft Decree Sheet & Partial Deposit Compliance",
    scheduledAt: addHoursIso(22, baseMs),
    presidingOfficer: "Sh. Arvind Kumar Sharma, DHJS",
    stage: "Compliance",
    isUrgent48h: true,
  },
  {
    id: "hr-3",
    judgmentId: "mhpu01-009210-2025",
    caseNumber: "MACP 742/2025",
    caseTitle: "Smt. Sunita Pawar v. MSRTC",
    courtName: "Shivajinagar MACT-03, Pune",
    courtRoom: "Hall 4, Annex Building",
    purpose: "Verification of Minor Fixed Deposit Receipts",
    scheduledAt: addHoursIso(38, baseMs),
    presidingOfficer: "Sh. D. V. Deshmukh, DJ-3",
    stage: "Compliance",
    isUrgent48h: true,
  },
  {
    id: "hr-4",
    judgmentId: "kabl01-007312-2025",
    caseNumber: "O.S. 3194/2025",
    caseTitle: "Smt. Meenakshi Deshpande v. Bengaluru Urban Estates",
    courtName: "City Civil Court (CCH-27), Bengaluru",
    courtRoom: "Court Hall 27",
    purpose: "Sub-Registrar Compliance Report & Cost Memo",
    scheduledAt: addHoursIso(96, baseMs),
    presidingOfficer: "Smt. Rohini Kulkarni, KSJS",
    stage: "Compliance",
    isUrgent48h: false,
  },
  {
    id: "hr-5",
    judgmentId: "dlsd03-003109-2025",
    caseNumber: "HMA 918/2025",
    caseTitle: "Dr. Ananya Chatterjee v. Sidharth Malhotra",
    courtName: "Saket Family Court, South Delhi",
    courtRoom: "Room 204, Family Block",
    purpose: "Reporting on Arrears Transfer & Petitioner Evidence",
    scheduledAt: addHoursIso(168, baseMs),
    presidingOfficer: "Ms. Kavita Bansal, DHJS",
    stage: "Evidence",
    isUrgent48h: false,
  },
];
}

export const MOCK_HEARINGS = buildMockHearings();

export function isWithin48Hours(scheduledAtIso, referenceTime = Date.now()) {
  const target = new Date(scheduledAtIso).getTime();
  const ref =
    typeof referenceTime === "number"
      ? referenceTime
      : new Date(referenceTime).getTime();
  if (Number.isNaN(target) || Number.isNaN(ref)) return false;
  const diffMs = target - ref;
  return diffMs >= 0 && diffMs <= 48 * 60 * 60 * 1000;
}

function getIstDayKey(date) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

export function formatIndianDateTime(iso, referenceTime = Date.now()) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) {
    return { dateLabel: "—", timeLabel: "—", countdownLabel: "" };
  }
  const dateLabel = new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(date);
  const timeLabel = new Intl.DateTimeFormat("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Kolkata",
  }).format(date);

  const refMs =
    typeof referenceTime === "number"
      ? referenceTime
      : new Date(referenceTime).getTime();
  const diffMs = date.getTime() - refMs;

  let countdownLabel = "";
  if (diffMs < 0) {
    countdownLabel = "Elapsed";
  } else {
    const totalMinutes = Math.max(1, Math.floor(diffMs / 60000));
    const hours = Math.floor(totalMinutes / 60);
    const mins = totalMinutes % 60;
    const tomorrowIst = getIstDayKey(new Date(refMs + 24 * 60 * 60 * 1000));
    const targetIst = getIstDayKey(date);

    if (hours < 1) {
      countdownLabel = `In ${mins}m`;
    } else if (targetIst === tomorrowIst && hours >= 12) {
      countdownLabel = `Tomorrow, ${timeLabel.toUpperCase()}`;
    } else if (hours < 48) {
      countdownLabel = mins > 0 ? `In ${hours}h ${mins}m` : `In ${hours}h`;
    } else {
      const days = Math.floor(hours / 24);
      const remHours = hours % 24;
      countdownLabel = remHours > 0 ? `In ${days}d ${remHours}h` : `In ${days}d`;
    }
  }

  return { dateLabel, timeLabel, countdownLabel };
}
