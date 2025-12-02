export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const commonResponses = {
  greeting: "Salom! Tezkor ilovasiga xush kelibsiz. Men sizga taomlar, aksiyalar va buyurtmalar haqida yordam berishim mumkin.",
  dishes: "Biz quyidagi taomlarni taklif etamiz: Palov, Kabob, Lavash, Pizza, Burger, Salat, Dessertlar va boshqalar. Qaysi birini xohlaysiz?",
  allergen: "Agar qanday allerjiya bo'lsa, tartibi bilan ko'rsatilgan achchiq va qo'shimchalar haqida o'ylang. Taom detalisiga kaloriya ma'lumoti mavjud.",
  promotion: "Bugun 50% gacha aksiya! Promo kod: SAVE50 - 100,000 so'mdan yuqori buyurtmalarda 5% chegirma.",
  delivery: "Yetkazib berish 30-40 daqiqa davom etadi. Naqd pul yoki karta orqali to'lash mumkin.",
  status: "Sizning buyurtma holati menyudan 'Buyurtmalar' bo'limida ko'rish mumkin.",
  help: "Men quyidagi savollar bilan yordam bera olaman:\n- Taomlar haqida\n- Aksiyalar\n- Yetkazib berish\n- Allerjiya\n- Buyurtma holati",
};

const keywords = {
  greeting: ['salom', 'assalamu', 'hello', 'hi', 'marhaba'],
  dishes: ['taom', 'menyu', 'nima', 'qaysi', 'tanlash', 'palov', 'kabob', 'lavash'],
  allergen: ['allerjiya', 'achchiq', 'mazasi', 'kaloriya', 'porciya'],
  promotion: ['aksiya', 'chegirma', 'promo', 'sovetish'],
  delivery: ['yetkazib', 'vaqt', 'summa', 'to\'lov'],
  status: ['buyurtma', 'holat', 'jarayon'],
  help: ['yordam', 'qanday', 'nimaga', 'qo\'shimcha'],
};

function matchKeywords(text: string, keywordList: string[]): boolean {
  const lowerText = text.toLowerCase();
  return keywordList.some(keyword => lowerText.includes(keyword));
}

export function generateAIResponse(userMessage: string): string {
  const message = userMessage.toLowerCase();

  if (matchKeywords(message, keywords.promotion)) {
    return commonResponses.promotion;
  }

  if (matchKeywords(message, keywords.allergen)) {
    return commonResponses.allergen;
  }

  if (matchKeywords(message, keywords.delivery)) {
    return commonResponses.delivery;
  }

  if (matchKeywords(message, keywords.status)) {
    return commonResponses.status;
  }

  if (matchKeywords(message, keywords.help)) {
    return commonResponses.help;
  }

  if (matchKeywords(message, keywords.dishes)) {
    return commonResponses.dishes;
  }

  if (matchKeywords(message, keywords.greeting)) {
    return commonResponses.greeting;
  }

  return "Afsuski, bu savolga javob bera olmadim. Boshqa savolni so'rang yoki qo'ng'iroq qilish uchun +998 (90) 123-45-67 raqamini chaqiring.";
}

export function createChatMessage(
  role: 'user' | 'assistant',
  content: string
): ChatMessage {
  return {
    id: Math.random().toString(36).substring(7),
    role,
    content,
    timestamp: new Date(),
  };
}
