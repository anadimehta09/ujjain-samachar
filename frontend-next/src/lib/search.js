// Hindi (Devanagari) aur Hinglish/English dono mein search chale, isliye
// har text ko ek "awaaz wali skeleton" mein badalte hain.
//   "महाकाल" -> "mkl"     "mahakal" / "mahakaal" -> "mkl"
//   "उज्जैन" -> "jn"       "ujjain" -> "jn"

const CONS = {
  "क": "k",
  "ख": "k",
  "ग": "g",
  "घ": "g",
  "ङ": "n",
  "च": "c",
  "छ": "c",
  "ज": "j",
  "झ": "j",
  "ञ": "n",
  "ट": "t",
  "ठ": "t",
  "ड": "d",
  "ढ": "d",
  "ण": "n",
  "त": "t",
  "थ": "t",
  "द": "d",
  "ध": "d",
  "न": "n",
  "प": "p",
  "फ": "f",
  "ब": "b",
  "भ": "b",
  "म": "m",
  "य": "y",
  "र": "r",
  "ल": "l",
  "ळ": "l",
  "व": "v",
  "श": "s",
  "ष": "s",
  "स": "s",
  "ह": "h",
  "़": "f",
  "ं": "n",
  "ँ": "n",
};

const SIGNS = {
  "ा": "a", "ि": "i", "ी": "i", "ु": "u", "ू": "u", "ृ": "ri",
  "े": "e", "ै": "ai", "ॉ": "o", "ो": "o", "ौ": "au",
  "अ": "a", "आ": "a", "इ": "i", "ई": "i", "उ": "u", "ऊ": "u", "ऋ": "ri",
  "ए": "e", "ऐ": "ai", "ऑ": "o", "ओ": "o", "औ": "au",
};

function devToRoman(text) {
  // Khaas jodi pehle: ज्ञ = gy, क्ष = ksh
  const t = [...text.replace(/ज्ञ/g, "gy").replace(/क्ष/g, "ksh")];
  let out = "";
  for (let i = 0; i < t.length; i++) {
    const ch = t[i];
    const c = CONS[ch];
    if (c !== undefined && ch !== "ं" && ch !== "ँ") {
      out += c;
      const next = t[i + 1];
      // Vowel sign ya halant na ho to consonant ke baad chhota "a" (jaise म = ma)
      if (next !== "़" && !SIGNS[next] && next !== "्") out += "a";
      else if (next === "़" && !SIGNS[t[i + 2]] && t[i + 2] !== "्") out += "a";
    } else if (ch === "ं" || ch === "ँ") out += "n";
    else if (SIGNS[ch]) out += SIGNS[ch];
    else if (!/[\u0900-\u097F]/.test(ch)) out += ch;
  }
  return out;
}

export function skeleton(text) {
  return devToRoman(String(text || "").toLowerCase().normalize("NFC"))
    .replace(/ksh/g, "ks")
    .replace(/sh/g, "s")
    .replace(/ch/g, "c")
    .replace(/[kgjtdpb]h/g, (m) => m[0])
    .replace(/ph/g, "f")
    .replace(/w/g, "v")
    .replace(/z/g, "j")
    .replace(/q/g, "k")
    .replace(/x/g, "ks")
    // kumbh / कुंभ: vowel ke bina aaya nasal (n, m) ek jaisa kar do
    .replace(/[nm](?=[bcdfgjklmnprstv])/g, "")
    .replace(/[aeiouyh]/g, "")
    .replace(/(.)\1+/g, "$1"); // jj -> j, ll -> l
}

// Har news ke liye ek baar bana lo
export function buildIndex(n) {
  const raw = `${n.title || ""} ${n.description || ""}`.toLowerCase();
  const key = raw
    .split(/[^\p{L}\p{M}\p{N}]+/u)
    .filter(Boolean)
    .map(skeleton)
    .join(" ");
  return { raw, key };
}

// Query ke har word ko match karo: seedha text mein, ya awaaz (skeleton) se
export function matchesQuery(index, query) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return true;
  return words.every((w) => {
    if (index.raw.includes(w)) return true;
    const k = skeleton(w);
    return k.length >= 2 && index.key.includes(k);
  });
}