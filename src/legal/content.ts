import type { Locale } from "@/i18n/config";
import { BUSINESS, DELIVERY_WINDOWS as W } from "@/lib/business";
import { formatPrice } from "@/lib/catalog";
import { MIN_ORDER_AMD } from "@/lib/delivery";

/**
 * Text of the shop's policy pages in Armenian, English and Russian. The bank requires the same
 * information in every language, so change all three together.
 *
 * Paragraphs may link to another policy page with [[terms]], [[returns]], [[privacy]] or
 * [[personal-data]].
 */
export type LegalSlug = "terms" | "returns" | "privacy" | "personal-data";

export type LegalSection = { heading: string; paragraphs?: string[]; list?: string[] };
export type LegalDoc = { title: string; sections: LegalSection[] };

export const LEGAL_UPDATED = "2026-12-09";

export const LEGAL_SLUGS: LegalSlug[] = ["terms", "returns", "privacy", "personal-data"];

const min = formatPrice(MIN_ORDER_AMD);
const B = BUSINESS;

function contacts(l: Locale): string[] {
  const label = {
    hy: ["Վաճառող", "ՀՎՀՀ", "Հասցե", "Հեռախոս", "Էլ. փոստ"],
    en: ["Seller", "Tax ID (TIN)", "Address", "Phone", "Email"],
    ru: ["Продавец", "ИНН (ՀՎՀՀ)", "Адрес", "Телефон", "Эл. почта"],
  }[l];
  return [
    `${label[0]}: ${B.legalName[l]}`,
    `${label[1]}: ${B.tin}`,
    `${label[2]}: ${B.address[l]}`,
    `${label[3]}: ${B.phone}`,
    `${label[4]}: ${B.email}`,
  ];
}

export const LEGAL: Record<LegalSlug, Record<Locale, LegalDoc>> = {
  // ---------------------------------------------------------------- TERMS
  terms: {
    hy: {
      title: "Վաճառքի և առաքման պայմաններ",
      sections: [
        {
          heading: "1. Ընդհանուր դրույթներ",
          paragraphs: [
            `Doggy's Shop կայքում ապրանքները վաճառում է ${B.legalName.hy}-ն (այսուհետ՝ «Վաճառող»)։ Պատվեր ձևակերպելով՝ դուք համաձայնում եք սույն պայմաններին։`,
          ],
          list: contacts("hy"),
        },
        {
          heading: "2. Ապրանքներ և գներ",
          paragraphs: [
            "Բոլոր գները նշված են ՀՀ դրամով (AMD) յուրաքանչյուր ապրանքի էջում։ Պատվերի վերջնական գումարը ցուցադրվում է զամբյուղում՝ վճարումից առաջ։",
            "Գործում է պատվերի ձևակերպման պահին կայքում նշված գինը։ Ապրանքի նկարը կարող է փոքր-ինչ տարբերվել փաթեթավորումից։",
            "Դեղամիջոցները և վիտամինները օգտագործեք հրահանգին համապատասխան. անհրաժեշտության դեպքում խորհրդակցեք անասնաբույժի հետ։",
          ],
        },
        {
          heading: "3. Պատվերի ձևակերպում",
          paragraphs: [
            "Ավելացրեք ապրանքները զամբյուղ, նշեք ձեր անունը, հեռախոսահամարը, առաքման հասցեն (և էլ. փոստը, եթե պատվիրում եք առանց հաշվի) և ընտրեք վճարման եղանակը։",
            "Պատվերն ընդունված է համարվում վճարման հաջող հաստատումից հետո։ Անհրաժեշտության դեպքում մենք կզանգահարենք ձեզ՝ պատվերը ճշտելու համար։",
            "Եթե վճարումից հետո ապրանքը հասանելի չլինի, մենք կկապվենք ձեզ հետ և կվերադարձնենք այդ ապրանքի գումարը։",
          ],
        },
        {
          heading: "4. Վճարում",
          paragraphs: [
            "Վճարումը կատարվում է առցանց՝ բանկային քարտով (Visa, Mastercard, ArCa) բանկի անվտանգ վճարման էջում, կամ Idram դրամապանակով։",
            "Քարտի տվյալները մուտքագրվում են միայն բանկի էջում. Վաճառողը չի ստանում և չի պահպանում ձեր քարտի տվյալները։",
          ],
        },
        {
          heading: "5. Առաքում",
          paragraphs: [
            `Առաքումն իրականացվում է միայն Երևանում և անվճար է։ Նվազագույն պատվերը ${min} է։`,
            "Առաքումն իրականացվում է օրական երկու անգամ.",
          ],
          list: [
            `մինչև ${W.firstCutoff}-ն ձևակերպված պատվերները առաքվում են նույն օրը՝ ${W.first} միջակայքում,`,
            `${W.firstCutoff}-ից ${W.secondCutoff}-ն ձևակերպված պատվերները առաքվում են նույն օրը՝ ${W.second} միջակայքում,`,
            `${W.secondCutoff}-ից հետո ձևակերպված պատվերները առաքվում են հաջորդ օրը՝ ${W.first} միջակայքում։`,
          ],
        },
        {
          heading: "",
          paragraphs: [
            "Պատվերն առաքվում է ամբողջությամբ՝ մեկ անգամով։ Առաքիչը կզանգահարի ձեզ առաքումից առաջ. եթե հնարավոր չլինի կապվել ձեզ հետ, մենք կհամաձայնեցնենք առաքման նոր ժամ։",
            "Ստանալիս ստուգեք ապրանքների քանակը, փաթեթավորումը և պիտանելիության ժամկետները։",
          ],
        },
        {
          heading: "6. Չեղարկում և վերադարձ",
          paragraphs: [
            "Պատվերը կարող եք չեղարկել մինչև դրա առաքման ուղարկվելը՝ ամբողջ գումարի վերադարձով։ Վերադարձի կանոնները նկարագրված են [[returns]] էջում։",
          ],
        },
        {
          heading: "7. Անձնական տվյալներ",
          paragraphs: [
            "Ձեր տվյալներն օգտագործվում են միայն պատվերը կատարելու համար, ինչպես նկարագրված է [[privacy]] և [[personal-data]] էջերում։",
          ],
        },
        {
          heading: "8. Եզրափակիչ դրույթներ",
          paragraphs: [
            "Սույն պայմանները կարգավորվում են Հայաստանի Հանրապետության օրենսդրությամբ։ Վեճերը լուծվում են բանակցությունների միջոցով, իսկ համաձայնության չգալու դեպքում՝ ՀՀ դատարաններում։",
            "Վաճառողը կարող է փոփոխել սույն պայմանները. ձեր պատվերի նկատմամբ գործում են պատվերի ձևակերպման պահին կայքում հրապարակված պայմանները։",
          ],
        },
      ],
    },
    en: {
      title: "Terms and Conditions of Sale and Delivery",
      sections: [
        {
          heading: "1. General",
          paragraphs: [
            `Products on the Doggy's Shop website are sold by ${B.legalName.en} (the "Seller"). By placing an order you agree to these terms.`,
          ],
          list: contacts("en"),
        },
        {
          heading: "2. Products and prices",
          paragraphs: [
            "All prices are shown in Armenian dram (AMD) on each product page. The final total of your order is shown in the cart before you pay.",
            "The price shown on the website when you place the order applies. Product photos may differ slightly from the packaging.",
            "Use medicines and vitamins according to their instructions, and consult a veterinarian when needed.",
          ],
        },
        {
          heading: "3. Placing an order",
          paragraphs: [
            "Add products to the cart, enter your name, phone number and delivery address (and your email if you order without an account), and choose a payment method.",
            "An order is accepted once its payment is confirmed. We may call you to confirm the details of your order.",
            "If a product turns out to be unavailable after you have paid, we will contact you and refund the amount paid for that product.",
          ],
        },
        {
          heading: "4. Payment",
          paragraphs: [
            "Payment is made online, by bank card (Visa, Mastercard, ArCa) on the bank's secure payment page, or with an Idram wallet.",
            "Card details are entered only on the bank's page; the Seller does not receive or store your card details.",
          ],
        },
        {
          heading: "5. Delivery",
          paragraphs: [
            `We deliver within Yerevan only, free of charge. The minimum order is ${min}.`,
            "Deliveries go out twice a day:",
          ],
          list: [
            `orders placed before ${W.firstCutoff} are delivered the same day between ${W.first};`,
            `orders placed between ${W.firstCutoff} and ${W.secondCutoff} are delivered the same day between ${W.second};`,
            `orders placed after ${W.secondCutoff} are delivered the next day between ${W.first}.`,
          ],
        },
        {
          heading: "",
          paragraphs: [
            "Each order is delivered in full, in one delivery. The courier will call you before arriving; if we can't reach you, we will agree a new delivery time with you.",
            "When you receive your order, please check the number of items, the packaging and the expiry dates.",
          ],
        },
        {
          heading: "6. Cancellations and returns",
          paragraphs: [
            "You can cancel an order with a full refund until it has been sent out for delivery. Returns are described in our [[returns]].",
          ],
        },
        {
          heading: "7. Personal data",
          paragraphs: [
            "We use your data only to fulfil your order, as described in our [[privacy]] and [[personal-data]].",
          ],
        },
        {
          heading: "8. Final provisions",
          paragraphs: [
            "These terms are governed by the laws of the Republic of Armenia. Disputes are settled by negotiation and, failing agreement, by the courts of the Republic of Armenia.",
            "The Seller may change these terms; your order is governed by the terms published on the website when you placed it.",
          ],
        },
      ],
    },
    ru: {
      title: "Условия продажи и доставки",
      sections: [
        {
          heading: "1. Общие положения",
          paragraphs: [
            `Товары на сайте Doggy's Shop продаёт ${B.legalName.ru} (далее — «Продавец»). Оформляя заказ, вы соглашаетесь с настоящими условиями.`,
          ],
          list: contacts("ru"),
        },
        {
          heading: "2. Товары и цены",
          paragraphs: [
            "Все цены указаны в армянских драмах (AMD) на странице каждого товара. Итоговая сумма заказа показывается в корзине до оплаты.",
            "Действует цена, указанная на сайте в момент оформления заказа. Фотография товара может немного отличаться от упаковки.",
            "Применяйте лекарства и витамины согласно инструкции и при необходимости консультируйтесь с ветеринаром.",
          ],
        },
        {
          heading: "3. Оформление заказа",
          paragraphs: [
            "Добавьте товары в корзину, укажите имя, номер телефона, адрес доставки (и эл. почту, если заказываете без аккаунта) и выберите способ оплаты.",
            "Заказ считается принятым после подтверждения оплаты. При необходимости мы позвоним вам, чтобы уточнить детали заказа.",
            "Если после оплаты товара не окажется в наличии, мы свяжемся с вами и вернём сумму, уплаченную за этот товар.",
          ],
        },
        {
          heading: "4. Оплата",
          paragraphs: [
            "Оплата производится онлайн: банковской картой (Visa, Mastercard, ArCa) на защищённой платёжной странице банка или кошельком Idram.",
            "Данные карты вводятся только на странице банка; Продавец не получает и не хранит данные вашей карты.",
          ],
        },
        {
          heading: "5. Доставка",
          paragraphs: [
            `Доставка осуществляется только по Еревану и бесплатно. Минимальная сумма заказа — ${min}.`,
            "Доставка выполняется два раза в день:",
          ],
          list: [
            `заказы, оформленные до ${W.firstCutoff}, доставляются в тот же день с ${W.first.replace("–", " до ")};`,
            `заказы, оформленные с ${W.firstCutoff} до ${W.secondCutoff}, доставляются в тот же день с ${W.second.replace("–", " до ")};`,
            `заказы, оформленные после ${W.secondCutoff}, доставляются на следующий день с ${W.first.replace("–", " до ")}.`,
          ],
        },
        {
          heading: "",
          paragraphs: [
            "Заказ доставляется полностью, за одну доставку. Курьер позвонит вам перед приездом; если мы не сможем с вами связаться, мы согласуем новое время доставки.",
            "При получении проверьте количество товаров, упаковку и сроки годности.",
          ],
        },
        {
          heading: "6. Отмена и возврат",
          paragraphs: [
            "Вы можете отменить заказ с полным возвратом денег, пока он не передан в доставку. Возврат товаров описан в разделе [[returns]].",
          ],
        },
        {
          heading: "7. Персональные данные",
          paragraphs: [
            "Мы используем ваши данные только для выполнения заказа, как описано в разделах [[privacy]] и [[personal-data]].",
          ],
        },
        {
          heading: "8. Заключительные положения",
          paragraphs: [
            "Настоящие условия регулируются законодательством Республики Армения. Споры решаются путём переговоров, а при недостижении согласия — в судах Республики Армения.",
            "Продавец может изменять настоящие условия; к вашему заказу применяются условия, опубликованные на сайте в момент его оформления.",
          ],
        },
      ],
    },
  },

  // ---------------------------------------------------------------- RETURNS
  returns: {
    hy: {
      title: "Չեղարկման և վերադարձի քաղաքականություն",
      sections: [
        {
          heading: "1. Պատվերի չեղարկում",
          paragraphs: [
            "Վճարված պատվերը կարող եք չեղարկել մինչև դրա առաքման ուղարկվելը. այդ դեպքում ամբողջ գումարը վերադարձվում է։ Չեղարկելու համար զանգահարեք կամ գրեք մեզ՝ նշելով պատվերի համարը։",
            "Առաքման ուղարկված պատվերը չեղարկել հնարավոր չէ։",
          ],
        },
        {
          heading: "2. Ապրանքների վերադարձ",
          paragraphs: [
            "Առողջության և անվտանգության նկատառումներից ելնելով՝ պատշաճ վիճակում գտնվող ապրանքները (կեր, դեղամիջոցներ, հիգիենայի միջոցներ և այլն) վերադարձի ենթակա չեն։",
            "Վերադարձ ընդունվում է միայն հետևյալ դեպքերում.",
          ],
          list: [
            "ապրանքի պիտանելիության ժամկետը լրացած է եղել առաքման պահին (ցանկացած ապրանք, ներառյալ կերը և դեղամիջոցները),",
            "կեր կամ դեղամիջոց չհանդիսացող ապրանքը (օրինակ՝ շան տնակ, անկողին, խաղալիք, աքսեսուար) առաքվել է վնասված կամ թերի։",
          ],
        },
        {
          heading: "3. Ինչպես դիմել",
          paragraphs: [
            "Առաքումից հետո 3 օրվա ընթացքում կապվեք մեզ հետ հեռախոսով կամ էլ. փոստով՝ նշելով պատվերի համարը և կցելով ապրանքի ու խնդրի լուսանկարները։ Պահպանեք ապրանքը և փաթեթավորումը։",
            "Դիմումը հաստատելուց հետո մենք կփոխարինենք ապրանքը կամ կվերադարձնենք դրա գումարը։",
          ],
        },
        {
          heading: "4. Գումարի վերադարձ",
          paragraphs: [
            "Գումարը վերադարձվում է նույն քարտին կամ Idram դրամապանակին, որով կատարվել է վճարումը, վերադարձը հաստատելուց հետո 10 աշխատանքային օրվա ընթացքում։ Գումարի մուտքագրման ժամկետը կարող է կախված լինել ձեր բանկից։",
          ],
        },
        { heading: "5. Կապ", list: contacts("hy") },
      ],
    },
    en: {
      title: "Cancellation and Return Policy",
      sections: [
        {
          heading: "1. Cancelling an order",
          paragraphs: [
            "You can cancel a paid order until it has been sent out for delivery, and the full amount will be refunded. To cancel, call or write to us with your order number.",
            "Orders that have already been sent out for delivery can't be cancelled.",
          ],
        },
        {
          heading: "2. Returning products",
          paragraphs: [
            "For health and safety reasons, products in proper condition (pet food, medicines, hygiene products and others) cannot be returned.",
            "We accept returns only in these cases:",
          ],
          list: [
            "the product was past its expiry date when it was delivered (any product, including food and medicines);",
            "a product that is not food or medicine (for example a dog house, bed, toy or accessory) was delivered damaged or defective.",
          ],
        },
        {
          heading: "3. How to request a return",
          paragraphs: [
            "Contact us by phone or email within 3 days of delivery, with your order number and photos of the product and the problem. Please keep the product and its packaging.",
            "Once we approve the request, we will replace the product or refund its price.",
          ],
        },
        {
          heading: "4. Refunds",
          paragraphs: [
            "Refunds are made to the same card or Idram wallet used for payment, within 10 working days after the refund is approved. The time it takes for the money to appear may depend on your bank.",
          ],
        },
        { heading: "5. Contact", list: contacts("en") },
      ],
    },
    ru: {
      title: "Политика отмены и возврата",
      sections: [
        {
          heading: "1. Отмена заказа",
          paragraphs: [
            "Оплаченный заказ можно отменить, пока он не передан в доставку; в этом случае вся сумма возвращается. Для отмены позвоните или напишите нам, указав номер заказа.",
            "Заказ, уже переданный в доставку, отменить нельзя.",
          ],
        },
        {
          heading: "2. Возврат товаров",
          paragraphs: [
            "По соображениям здоровья и безопасности товары надлежащего качества (корм, лекарства, средства гигиены и другие) возврату не подлежат.",
            "Возврат принимается только в следующих случаях:",
          ],
          list: [
            "на момент доставки срок годности товара истёк (любой товар, включая корм и лекарства);",
            "товар, не являющийся кормом или лекарством (например, будка, лежанка, игрушка или аксессуар), доставлен повреждённым или с дефектом.",
          ],
        },
        {
          heading: "3. Как оформить возврат",
          paragraphs: [
            "Свяжитесь с нами по телефону или эл. почте в течение 3 дней после доставки, указав номер заказа и приложив фотографии товара и проблемы. Сохраните товар и упаковку.",
            "После одобрения заявки мы заменим товар или вернём его стоимость.",
          ],
        },
        {
          heading: "4. Возврат денег",
          paragraphs: [
            "Деньги возвращаются на ту же карту или кошелёк Idram, с которых была произведена оплата, в течение 10 рабочих дней после одобрения возврата. Срок зачисления может зависеть от вашего банка.",
          ],
        },
        { heading: "5. Контакты", list: contacts("ru") },
      ],
    },
  },

  // ---------------------------------------------------------------- PRIVACY
  privacy: {
    hy: {
      title: "Գաղտնիության քաղաքականություն",
      sections: [
        {
          heading: "1. Ով է պատասխանատու ձեր տվյալների համար",
          paragraphs: [`Doggy's Shop կայքը սպասարկում է ${B.legalName.hy}-ն։`],
          list: contacts("hy"),
        },
        {
          heading: "2. Ինչ տվյալներ ենք հավաքում",
          list: [
            "հաշվի տվյալներ՝ անուն, էլ. փոստ և գաղտնաբառ (պահվում է միայն գաղտնագրված տեսքով),",
            "Google-ով մուտք գործելիս՝ ձեր անունը, էլ. փոստը և պրոֆիլի նկարը Google-ից,",
            "պատվերի տվյալներ՝ անուն, հեռախոսահամար, առաքման հասցե, էլ. փոստ, պատվիրված ապրանքներ և գումարներ,",
            "կապի ձևով ուղարկված հաղորդագրություններ,",
            "անհրաժեշտ cookie ֆայլեր (տե՛ս 4-րդ կետը)։",
          ],
        },
        {
          heading: "3. Վճարման տվյալներ",
          paragraphs: [
            "Քարտի տվյալները մուտքագրվում են միայն բանկի վճարման էջում, իսկ Idram-ով վճարումը կատարվում է Idram համակարգում։ Մենք չենք տեսնում և չենք պահպանում ձեր քարտի տվյալները. մենք ստանում ենք միայն վճարման արդյունքը և գործարքի համարը։",
          ],
        },
        {
          heading: "4. Cookie ֆայլեր",
          paragraphs: [
            "Կայքն օգտագործում է միայն աշխատանքի համար անհրաժեշտ cookie ֆայլեր և դիտարկչի պահոց՝ ձեր մուտքը հաշիվ, զամբյուղը, ընտրված լեզուն պահելու և վճարումից հետո պատվերը գտնելու համար։ Մենք չենք օգտագործում գովազդային կամ հետևող cookie ֆայլեր։",
          ],
        },
        {
          heading: "5. Ինչի համար ենք օգտագործում տվյալները",
          list: [
            "պատվերներն ընդունելու, վճարումները հաստատելու և ապրանքներն առաքելու համար,",
            "պատվերի վերաբերյալ ձեզ հետ կապվելու համար,",
            "ձեր հաշիվը սպասարկելու և հաղորդագրություններին պատասխանելու համար,",
            "օրենքով սահմանված պարտականությունները (օրինակ՝ հաշվապահական հաշվառում) կատարելու համար։",
          ],
        },
        {
          heading: "6. Ում ենք փոխանցում տվյալները",
          list: [
            "առաքիչին՝ ձեր անունը, հեռախոսահամարը և առաքման հասցեն,",
            "բանկին, ArCa համակարգին և Idram-ին՝ վճարումը կատարելու համար անհրաժեշտ տվյալները,",
            "կայքը և տվյալների բազան սպասարկող տեխնիկական ծառայություններին (Vercel, Neon), որոնց սերվերները գտնվում են ԱՄՆ-ում,",
            "Google-ին՝ միայն եթե մուտք եք գործում Google-ով։",
          ],
          paragraphs: ["Մենք չենք վաճառում և գովազդային նպատակներով չենք փոխանցում ձեր տվյալները։"],
        },
        {
          heading: "7. Անվտանգություն",
          paragraphs: [
            "Կայքը աշխատում է անվտանգ (HTTPS) կապով, գաղտնաբառերը պահվում են գաղտնագրված տեսքով, իսկ պատվերների տվյալներին հասանելիություն ունի միայն խանութի ադմինիստրացիան։",
          ],
        },
        {
          heading: "8. Ձեր իրավունքները",
          paragraphs: [
            "Ձեր տվյալները տեսնելու, ուղղելու կամ ջնջելու իրավունքները և դրանց իրականացման կարգը նկարագրված են [[personal-data]] էջում։",
            "Մենք կարող ենք թարմացնել այս քաղաքականությունը. գործում է կայքում հրապարակված տարբերակը։",
          ],
        },
      ],
    },
    en: {
      title: "Privacy Policy",
      sections: [
        {
          heading: "1. Who is responsible for your data",
          paragraphs: [`The Doggy's Shop website is operated by ${B.legalName.en}.`],
          list: contacts("en"),
        },
        {
          heading: "2. What we collect",
          list: [
            "account data: name, email and password (stored only in encrypted form);",
            "when you sign in with Google: your name, email and profile picture from Google;",
            "order data: name, phone number, delivery address, email, ordered products and amounts;",
            "messages sent through the contact form;",
            "necessary cookies (see section 4).",
          ],
        },
        {
          heading: "3. Payment data",
          paragraphs: [
            "Card details are entered only on the bank's payment page, and Idram payments are made in the Idram system. We do not see or store your card details; we only receive the result of the payment and its transaction number.",
          ],
        },
        {
          heading: "4. Cookies",
          paragraphs: [
            "The website uses only cookies and browser storage that it needs to work: to keep you signed in, keep your cart and chosen language, and find your order after payment. We do not use advertising or tracking cookies.",
          ],
        },
        {
          heading: "5. How we use your data",
          list: [
            "to accept orders, confirm payments and deliver products;",
            "to contact you about your order;",
            "to run your account and answer your messages;",
            "to meet legal obligations, such as accounting records.",
          ],
        },
        {
          heading: "6. Who we share data with",
          list: [
            "the courier: your name, phone number and delivery address;",
            "the bank, the ArCa system and Idram: the data needed to process the payment;",
            "the technical services that host the website and database (Vercel, Neon), whose servers are in the USA;",
            "Google: only if you sign in with Google.",
          ],
          paragraphs: ["We do not sell your data or share it for advertising."],
        },
        {
          heading: "7. Security",
          paragraphs: [
            "The website uses a secure (HTTPS) connection, passwords are stored in encrypted form, and only the shop's administration can access order data.",
          ],
        },
        {
          heading: "8. Your rights",
          paragraphs: [
            "Your rights to see, correct or delete your data, and how to use them, are described in our [[personal-data]].",
            "We may update this policy; the version published on the website applies.",
          ],
        },
      ],
    },
    ru: {
      title: "Политика конфиденциальности",
      sections: [
        {
          heading: "1. Кто отвечает за ваши данные",
          paragraphs: [`Сайт Doggy's Shop обслуживает ${B.legalName.ru}.`],
          list: contacts("ru"),
        },
        {
          heading: "2. Какие данные мы собираем",
          list: [
            "данные аккаунта: имя, эл. почта и пароль (хранится только в зашифрованном виде);",
            "при входе через Google: ваше имя, эл. почта и фото профиля из Google;",
            "данные заказа: имя, номер телефона, адрес доставки, эл. почта, заказанные товары и суммы;",
            "сообщения, отправленные через форму обратной связи;",
            "необходимые файлы cookie (см. пункт 4).",
          ],
        },
        {
          heading: "3. Платёжные данные",
          paragraphs: [
            "Данные карты вводятся только на платёжной странице банка, а оплата через Idram производится в системе Idram. Мы не видим и не храним данные вашей карты; мы получаем только результат оплаты и номер транзакции.",
          ],
        },
        {
          heading: "4. Файлы cookie",
          paragraphs: [
            "Сайт использует только необходимые для работы файлы cookie и хранилище браузера: чтобы сохранять вход в аккаунт, корзину, выбранный язык и находить заказ после оплаты. Мы не используем рекламные или отслеживающие файлы cookie.",
          ],
        },
        {
          heading: "5. Как мы используем данные",
          list: [
            "чтобы принимать заказы, подтверждать оплату и доставлять товары;",
            "чтобы связываться с вами по поводу заказа;",
            "чтобы обслуживать ваш аккаунт и отвечать на сообщения;",
            "чтобы выполнять обязанности, установленные законом (например, бухгалтерский учёт).",
          ],
        },
        {
          heading: "6. Кому мы передаём данные",
          list: [
            "курьеру: ваше имя, номер телефона и адрес доставки;",
            "банку, системе ArCa и Idram: данные, необходимые для проведения оплаты;",
            "техническим сервисам, на которых работают сайт и база данных (Vercel, Neon); их серверы находятся в США;",
            "Google: только если вы входите через Google.",
          ],
          paragraphs: ["Мы не продаём ваши данные и не передаём их в рекламных целях."],
        },
        {
          heading: "7. Безопасность",
          paragraphs: [
            "Сайт работает по защищённому соединению (HTTPS), пароли хранятся в зашифрованном виде, а доступ к данным заказов есть только у администрации магазина.",
          ],
        },
        {
          heading: "8. Ваши права",
          paragraphs: [
            "Ваши права на просмотр, исправление и удаление данных и порядок их осуществления описаны в разделе [[personal-data]].",
            "Мы можем обновлять эту политику; действует версия, опубликованная на сайте.",
          ],
        },
      ],
    },
  },

  // ---------------------------------------------------------------- PERSONAL DATA
  "personal-data": {
    hy: {
      title: "Անձնական տվյալների մշակման քաղաքականություն",
      sections: [
        {
          heading: "1. Տվյալներ մշակողը",
          paragraphs: [
            "Անձնական տվյալները մշակվում են «Անձնական տվյալների պաշտպանության մասին» ՀՀ օրենքին համապատասխան։ Տվյալներ մշակողը՝",
          ],
          list: contacts("hy"),
        },
        {
          heading: "2. Ում տվյալներն ենք մշակում",
          paragraphs: ["Կայքում պատվեր ձևակերպող, հաշիվ ստեղծող կամ կապի ձևով մեզ գրող անձանց։"],
        },
        {
          heading: "3. Մշակվող տվյալները",
          paragraphs: [
            "Անուն, էլ. փոստ, հեռախոսահամար, առաքման հասցե, պատվերների պատմություն, հաղորդագրություններ, իսկ Google-ով մուտքի դեպքում՝ նաև պրոֆիլի նկար։ Քարտի տվյալները մենք չենք մշակում։",
          ],
        },
        {
          heading: "4. Նպատակները և հիմքերը",
          list: [
            "պատվերի կատարում (վաճառք, վճարում, առաքում)՝ պայմանագրի կատարման հիմքով,",
            "հաշվի սպասարկում և հաղորդագրություններին պատասխանում՝ ձեր համաձայնության հիմքով,",
            "հաշվապահական և հարկային հաշվառում՝ օրենքով սահմանված պարտականության հիմքով։",
          ],
          paragraphs: [
            "Պատվեր ձևակերպելով, հաշիվ ստեղծելով կամ հաղորդագրություն ուղարկելով՝ դուք համաձայնություն եք տալիս ձեր տվյալների մշակմանը սույն քաղաքականությանը համապատասխան։",
          ],
        },
        {
          heading: "5. Պահպանման ժամկետը",
          paragraphs: [
            "Հաշվի տվյալները պահվում են մինչև հաշվի ջնջումը, պատվերների տվյալները՝ օրենքով պահանջվող ժամկետով, իսկ հաղորդագրությունները՝ ոչ ավելի, քան անհրաժեշտ է դրանց պատասխանելու համար։",
          ],
        },
        {
          heading: "6. Տվյալների փոխանցում",
          paragraphs: [
            "Տվյալները փոխանցվում են միայն [[privacy]] էջում նշված անձանց՝ առաքիչին, վճարային համակարգերին և տեխնիկական ծառայություններին։ Կայքը և տվյալների բազան գտնվում են ԱՄՆ-ում տեղակայված սերվերներում (Vercel, Neon). սույն քաղաքականությանը համաձայնելով՝ դուք համաձայնում եք տվյալների այդ փոխանցմանը։",
          ],
        },
        {
          heading: "7. Ձեր իրավունքները",
          list: [
            "ստանալ տեղեկություններ ձեր տվյալների մշակման մասին և ծանոթանալ դրանց,",
            "պահանջել ուղղել ոչ ճշգրիտ տվյալները,",
            "պահանջել ջնջել ձեր տվյալները, եթե օրենքը չի պահանջում դրանց պահպանումը,",
            "ցանկացած ժամանակ հետ վերցնել ձեր համաձայնությունը,",
            "բողոքարկել տվյալների մշակումը ՀՀ արդարադատության նախարարության Անձնական տվյալների պաշտպանության գործակալությունում կամ դատարանում։",
          ],
          paragraphs: [
            `Ձեր իրավունքներից օգտվելու համար գրեք ${B.email} հասցեին. մենք կպատասխանենք օրենքով սահմանված ժամկետում։`,
          ],
        },
        {
          heading: "8. Պաշտպանության միջոցներ",
          paragraphs: [
            "Տվյալները փոխանցվում են անվտանգ (HTTPS) կապով, գաղտնաբառերը պահվում են գաղտնագրված տեսքով, իսկ տվյալներին հասանելիություն ունեն միայն լիազորված անձինք։",
          ],
        },
      ],
    },
    en: {
      title: "Personal Data Processing Policy",
      sections: [
        {
          heading: "1. Data controller",
          paragraphs: [
            "Personal data is processed in accordance with the Law of the Republic of Armenia on Protection of Personal Data. The data controller is:",
          ],
          list: contacts("en"),
        },
        {
          heading: "2. Whose data we process",
          paragraphs: ["People who place orders on the website, create an account, or write to us through the contact form."],
        },
        {
          heading: "3. Data processed",
          paragraphs: [
            "Name, email, phone number, delivery address, order history, messages and, when you sign in with Google, your profile picture. We do not process card details.",
          ],
        },
        {
          heading: "4. Purposes and legal grounds",
          list: [
            "fulfilling orders (sale, payment, delivery), on the basis of performing the contract;",
            "running your account and answering messages, on the basis of your consent;",
            "accounting and tax records, on the basis of a legal obligation.",
          ],
          paragraphs: [
            "By placing an order, creating an account or sending a message, you consent to the processing of your data as described in this policy.",
          ],
        },
        {
          heading: "5. How long we keep data",
          paragraphs: [
            "Account data is kept until the account is deleted, order data for the period required by law, and messages no longer than needed to answer them.",
          ],
        },
        {
          heading: "6. Transfer of data",
          paragraphs: [
            "Data is shared only with the parties listed in our [[privacy]]: the courier, the payment systems and technical service providers. The website and database run on servers in the USA (Vercel, Neon); by accepting this policy you consent to this transfer.",
          ],
        },
        {
          heading: "7. Your rights",
          list: [
            "to be informed about the processing of your data and to access it;",
            "to have inaccurate data corrected;",
            "to have your data deleted, unless the law requires us to keep it;",
            "to withdraw your consent at any time;",
            "to complain to the Personal Data Protection Agency of the Ministry of Justice of the Republic of Armenia, or to a court.",
          ],
          paragraphs: [`To use your rights, write to ${B.email}; we will answer within the time limits set by law.`],
        },
        {
          heading: "8. Protection measures",
          paragraphs: [
            "Data is transmitted over a secure (HTTPS) connection, passwords are stored in encrypted form, and only authorised people can access the data.",
          ],
        },
      ],
    },
    ru: {
      title: "Политика обработки персональных данных",
      sections: [
        {
          heading: "1. Оператор данных",
          paragraphs: [
            "Персональные данные обрабатываются в соответствии с Законом Республики Армения «О защите персональных данных». Оператор данных:",
          ],
          list: contacts("ru"),
        },
        {
          heading: "2. Чьи данные мы обрабатываем",
          paragraphs: ["Лиц, которые оформляют заказ на сайте, создают аккаунт или пишут нам через форму обратной связи."],
        },
        {
          heading: "3. Обрабатываемые данные",
          paragraphs: [
            "Имя, эл. почта, номер телефона, адрес доставки, история заказов, сообщения, а при входе через Google — также фото профиля. Данные карт мы не обрабатываем.",
          ],
        },
        {
          heading: "4. Цели и основания",
          list: [
            "выполнение заказа (продажа, оплата, доставка) — на основании исполнения договора;",
            "обслуживание аккаунта и ответы на сообщения — на основании вашего согласия;",
            "бухгалтерский и налоговый учёт — на основании обязанности, установленной законом.",
          ],
          paragraphs: [
            "Оформляя заказ, создавая аккаунт или отправляя сообщение, вы даёте согласие на обработку ваших данных в соответствии с настоящей политикой.",
          ],
        },
        {
          heading: "5. Срок хранения",
          paragraphs: [
            "Данные аккаунта хранятся до его удаления, данные заказов — в течение срока, требуемого законом, а сообщения — не дольше, чем нужно для ответа на них.",
          ],
        },
        {
          heading: "6. Передача данных",
          paragraphs: [
            "Данные передаются только лицам, указанным в разделе [[privacy]]: курьеру, платёжным системам и техническим сервисам. Сайт и база данных работают на серверах в США (Vercel, Neon); принимая настоящую политику, вы соглашаетесь на такую передачу.",
          ],
        },
        {
          heading: "7. Ваши права",
          list: [
            "получать информацию об обработке ваших данных и знакомиться с ними;",
            "требовать исправления неточных данных;",
            "требовать удаления ваших данных, если закон не обязывает их хранить;",
            "в любое время отозвать своё согласие;",
            "обжаловать обработку данных в Агентстве по защите персональных данных Министерства юстиции Республики Армения или в суде.",
          ],
          paragraphs: [`Чтобы воспользоваться своими правами, напишите на ${B.email}; мы ответим в сроки, установленные законом.`],
        },
        {
          heading: "8. Меры защиты",
          paragraphs: [
            "Данные передаются по защищённому соединению (HTTPS), пароли хранятся в зашифрованном виде, а доступ к данным есть только у уполномоченных лиц.",
          ],
        },
      ],
    },
  },
};
