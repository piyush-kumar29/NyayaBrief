import { NextResponse } from "next/server";
import {
  cacheJudgmentTranslationInStore,
  getJudgmentByIdFromStore,
} from "@/lib/judgmentStore";

const HI_GLOSSARY = [
  [/\bCommercial Courts Act(?:,\s*2015)?\b/gi, "वाणिज्यिक न्यायालय अधिनियम, 2015"],
  [/\bNegotiable Instruments Act(?:,\s*1881)?|\bNI Act\b/gi, "परक्राम्य लिखत अधिनियम (NI Act)"],
  [/\bBharatiya Sakshya Adhiniyam(?:,\s*2023)?|\bBSA\b/gi, "भारतीय साक्ष्य अधिनियम (BSA), 2023"],
  [/\bBharatiya Nagarik Suraksha Sanhita(?:,\s*2023)?|\bBNSS\b/gi, "भारतीय नागरिक सुरक्षा संहिता (BNSS), 2023"],
  [/\bBharatiya Nyaya Sanhita(?:,\s*2023)?|\bBNS\b/gi, "भारतीय न्याय संहिता (BNS), 2023"],
  [/\bCode of Civil Procedure(?:,\s*1908)?|\bCPC\b/gi, "सिविल प्रक्रिया संहिता (CPC)"],
  [/\bSupreme Court of India\b|\bSupreme Court\b/gi, "सर्वोच्च न्यायालय"],
  [/\bHigh Court\b/gi, "उच्च न्यायालय"],
  [/\bDistrict Court\b/gi, "ज़िला न्यायालय"],
  [/\bPre-institution mediation\b/gi, "वाद-पूर्व मध्यस्थता"],
  [/\bNon-Starter Report\b/gi, "नॉन-स्टार्टर रिपोर्ट"],
  [/\bRatio Decidendi\b/gi, "निर्णय का मुख्य विधिक आधार"],
  [/\bProcedural Finding\b/gi, "प्रक्रियात्मक निष्कर्ष"],
  [/\bOperative Relief\b/gi, "प्रवर्तन अनुतोष"],
  [/\bEvidentiary Ruling\b/gi, "साक्ष्य विषयक निर्णय"],
  [/\bPresiding Officer\b/gi, "पीठासीन अधिकारी"],
  [/\bPetition(?:er)?\b/gi, "याचिकाकर्ता"],
  [/\bPlaintiff\b/gi, "वादी"],
  [/\bDefendant\b/gi, "प्रतिवादी"],
  [/\bRespondent\b/gi, "प्रत्यर्थी"],
  [/\bComplainant\b/gi, "परिवादी"],
  [/\bAccused\b/gi, "अभियुक्त"],
  [/\bSections?\b/gi, "धारा"],
  [/\bJudgment\b/gi, "निर्णय"],
  [/\bOrder\b/gi, "आदेश"],
  [/\bDecree(?:d)?\b/gi, "डिक्री"],
  [/\bDismissed\b/gi, "खारिज"],
  [/\bAllowed\b/gi, "स्वीकृत"],
  [/\bEvidence\b/gi, "साक्ष्य"],
  [/\bCompliance\b/gi, "अनुपालन"],
  [/\bInterest\b/gi, "ब्याज"],
  [/\bInvoices?\b/gi, "चालान"],
  [/\bCheque\b/gi, "चेक"],
  [/\bCompensation\b/gi, "मुआवजा"],
  [/\bMaintenance\b/gi, "भरण-पोषण"],
  [/\bSuit\b/gi, "वाद"],
  [/\bCourt\b/gi, "न्यायालय"],
];

const HINGLISH_GLOSSARY = [
  [/\bThreshold statutory compliance\b/gi, "mandatory statutory compliance"],
  [/\bPreponderance of probabilities\b/gi, "probabilities ke balance par"],
  [/\bPresiding Officer\b/gi, "Judge Sahab / Presiding Officer"],
  [/\bDocumentary proof\b/gi, "documentary saboot"],
  [/\bCompliance\b/gi, "compliance / palan"],
  [/\bAdmissible\b/gi, "court mein valid / admissible"],
  [/\bDismissed\b/gi, "dismiss / kharij"],
  [/\bAllowed\b/gi, "allow / manzoor"],
  [/\bDecreed in Part\b/gi, "partly decreed (anshik roop se manzoor)"],
];

function applyGlossary(text, pairs) {
  let out = String(text || "").trim();
  for (const [pattern, replacement] of pairs) {
    out = out.replace(pattern, replacement);
  }
  return out;
}

function localizeTextToHindi(text) {
  const cleaned = applyGlossary(text, HI_GLOSSARY);
  return cleaned;
}

function buildStructuredFallbackTranslation(judgment, targetLang) {
  const citesList = (judgment.citations || [])
    .slice(0, 3)
    .map((c) => c.cite)
    .join(", ");

  if (targetLang === "hi") {
    return {
      overview: `${judgment.courtName} के समक्ष वाद संख्या ${judgment.caseNumber} (${judgment.title}) में प्रस्तुत अभिलेखों और विधिक तथ्यों का विश्लेषण: ${localizeTextToHindi(
        judgment.legalBrief.overview
      )}`,
      executiveSummary: `${judgment.courtName} ने वाद संख्या ${judgment.caseNumber} में अभिलेख पर उपलब्ध साक्ष्यों व वैधानिक प्रावधानों (${
        citesList || "प्रासंगिक विधिक धाराएँ"
      }) के मूल्यांकन के पश्चात यह स्पष्ट निर्णय दिया कि — ${localizeTextToHindi(
        judgment.legalBrief.ratioDecidendi
      )}`,
      issuesFramed: (judgment.legalBrief.issuesFramed || []).map(
        (issue, idx) =>
          `विवाद-बिंदु ${idx + 1}: ${localizeTextToHindi(issue)}`
      ),
      operativeOrder: `अंतिम आदेश (${
        judgment.outcome || "निस्तारित"
      }): ${localizeTextToHindi(judgment.legalBrief.operativeOrder)}`,
      plainEnglishSummary: `${judgment.district} न्यायालय ने वाद ${
        judgment.caseNumber
      } (${judgment.petitioner} बनाम ${judgment.respondent}) का निस्तारण करते हुए '${
        judgment.outcome === "Allowed" ? "स्वीकृत" : judgment.outcome
      }' का आदेश पारित किया। ${localizeTextToHindi(
        judgment.plainEnglish.summary
      )}`,
      whatThisMeans: `सरल शब्दों में, न्यायालय ने अभिलेख पर मौजूद दस्तावेजी प्रमाणों और विधिक अनुपालन को मान्यता दी है। ${localizeTextToHindi(
        judgment.plainEnglish.whatThisMeans
      )}`,
      keyLegalPoints: (judgment.legalPoints || []).map((lp, idx) => ({
        title: `मुख्य विधिक बिंदु ${idx + 1}: ${localizeTextToHindi(lp.title)}`,
        holding: `न्यायालय का निष्कर्ष (${localizeTextToHindi(
          lp.tag
        )}): ${localizeTextToHindi(lp.holding)}`,
      })),
      nextSteps: (judgment.plainEnglish.nextSteps || []).map(
        (step, idx) => `कदम ${idx + 1}: ${localizeTextToHindi(step)}`
      ),
      paragraphs: (judgment.paragraphs || []).map((p) => ({
        num: p.num,
        heading: p.heading
          ? `पैरा ${p.num} · ${localizeTextToHindi(p.heading)}`
          : `पैरा ${p.num}`,
        text: `न्यायालयी अभिलेख (पैरा ${p.num}): ${localizeTextToHindi(
          p.text
        )}`,
      })),
    };
  }

  return {
    overview: `${judgment.courtName} mein case ${judgment.caseNumber} (${
      judgment.title
    }) ke record par maujood pleadings aur documents ka overview: ${applyGlossary(
      judgment.legalBrief.overview,
      HINGLISH_GLOSSARY
    )}`,
    executiveSummary: `${judgment.courtName} ne ${judgment.caseNumber} (${
      judgment.title
    }) mein documents aur ${
      citesList || "statutory provisions"
    } ko examine karte hue clearly hold kiya ki ${applyGlossary(
      judgment.legalBrief.ratioDecidendi,
      HINGLISH_GLOSSARY
    )}`,
    issuesFramed: (judgment.legalBrief.issuesFramed || []).map(
      (issue, idx) =>
        `Issue ${idx + 1}: Court ko yeh decide karna tha — ${applyGlossary(
          issue,
          HINGLISH_GLOSSARY
        )}`
    ),
    operativeOrder: `Operative Order (${
      judgment.outcome || "Allowed"
    }): ${applyGlossary(judgment.legalBrief.operativeOrder, HINGLISH_GLOSSARY)}`,
    plainEnglishSummary: `${judgment.district} court ne ${
      judgment.caseNumber
    } (${judgment.petitioner} vs ${judgment.respondent}) mein '${
      judgment.outcome
    }' order pass kiya hai. ${applyGlossary(
      judgment.plainEnglish.summary,
      HINGLISH_GLOSSARY
    )}`,
    whatThisMeans: `Simple terms mein, Court ne record par maujood documentary proof aur statutory compliance ko uphold kiya hai. ${applyGlossary(
      judgment.plainEnglish.whatThisMeans,
      HINGLISH_GLOSSARY
    )}`,
    keyLegalPoints: (judgment.legalPoints || []).map((lp, idx) => ({
      title: `Key Legal Point ${idx + 1}: ${applyGlossary(
        lp.title,
        HINGLISH_GLOSSARY
      )}`,
      holding: `Court ka clear holding (${lp.tag}): ${applyGlossary(
        lp.holding,
        HINGLISH_GLOSSARY
      )}`,
    })),
    nextSteps: (judgment.plainEnglish.nextSteps || []).map(
      (step, idx) =>
        `Step ${idx + 1}: ${applyGlossary(step, HINGLISH_GLOSSARY)}`
    ),
    paragraphs: (judgment.paragraphs || []).map((p) => ({
      num: p.num,
      heading: p.heading
        ? `Para ${p.num} · ${applyGlossary(p.heading, HINGLISH_GLOSSARY)}`
        : `Para ${p.num}`,
      text: `Court Order Record [Para ${p.num}]: ${applyGlossary(
        p.text,
        HINGLISH_GLOSSARY
      )}`,
    })),
  };
}

async function translateViaLlm(judgment, targetLang, apiKey) {
  try {
    const langInstruction =
      targetLang === "hi"
        ? "natural, formal Indian judicial Hindi in Devanagari script"
        : "clear, conversational Hinglish (Romanized Hindi-English legal phrasing used by Indian advocates)";

    const payload = {
      model: process.env.AI_MODEL || "gpt-4o-mini",
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content: `You are an Indian District Court legal translator. Translate the provided judgment brief into ${langInstruction}. Return valid JSON with keys: overview (string), executiveSummary (string), issuesFramed (array of strings), operativeOrder (string), plainEnglishSummary (string), whatThisMeans (string), keyLegalPoints (array of {title, holding}), nextSteps (array of strings), paragraphs (array of {num, heading, text}).`,
        },
        {
          role: "user",
          content: JSON.stringify({
            caseNumber: judgment.caseNumber,
            overview: judgment.legalBrief.overview,
            executiveSummary: judgment.legalBrief.ratioDecidendi,
            issuesFramed: judgment.legalBrief.issuesFramed,
            operativeOrder: judgment.legalBrief.operativeOrder,
            plainEnglishSummary: judgment.plainEnglish.summary,
            whatThisMeans: judgment.plainEnglish.whatThisMeans,
            keyLegalPoints: judgment.legalPoints.map((lp) => ({
              title: lp.title,
              holding: lp.holding,
            })),
            nextSteps: judgment.plainEnglish.nextSteps,
            paragraphs: judgment.paragraphs.map((p) => ({
              num: p.num,
              heading: p.heading,
              text: p.text,
            })),
          }),
        },
      ],
    };

    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify(payload),
    });

    if (!res.ok) return null;
    const data = await res.json();
    const raw = data.choices?.[0]?.message?.content;
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { judgmentId, targetLang } = body;

    if (
      !judgmentId ||
      (targetLang !== "hi" && targetLang !== "hinglish")
    ) {
      return NextResponse.json(
        { error: "judgmentId and targetLang ('hi' | 'hinglish') are required." },
        { status: 400 }
      );
    }

    const judgment = await getJudgmentByIdFromStore(judgmentId);
    if (!judgment) {
      return NextResponse.json(
        { error: "Judgment not found." },
        { status: 404 }
      );
    }

    const cached = judgment.translations?.[targetLang];
    if (
      cached &&
      cached.overview &&
      cached.issuesFramed &&
      cached.operativeOrder &&
      cached.paragraphs
    ) {
      return NextResponse.json({ translation: cached, cached: true });
    }

    const apiKey = process.env.AI_API_KEY || process.env.OPENAI_API_KEY;
    let translation = apiKey
      ? await translateViaLlm(judgment, targetLang, apiKey)
      : null;

    if (!translation) {
      translation = buildStructuredFallbackTranslation(judgment, targetLang);
    }

    await cacheJudgmentTranslationInStore(judgmentId, targetLang, translation);
    return NextResponse.json({ translation, cached: false });
  } catch (error) {
    console.error("Translate API error:", error);
    return NextResponse.json(
      { error: "Failed to translate judgment summary." },
      { status: 500 }
    );
  }
}
