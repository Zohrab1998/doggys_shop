import { NextResponse } from "next/server";
import { getLocale } from "@/i18n/server";
import { localizeProduct } from "@/lib/catalog";
import { prisma } from "@/lib/prisma";

/** Live search suggestions for the header search box: up to 6 matching products. */
export async function GET(req: Request) {
  const q = new URL(req.url).searchParams.get("q")?.trim().slice(0, 100) ?? "";
  if (q.length < 2) {
    return NextResponse.json({ ok: true, products: [] });
  }

  const products = await prisma.product.findMany({
    where: {
      OR: [
        { name: { contains: q, mode: "insensitive" } },
        { nameHy: { contains: q, mode: "insensitive" } },
        { nameRu: { contains: q, mode: "insensitive" } },
        { brand: { name: { contains: q, mode: "insensitive" } } },
      ],
    },
    orderBy: [{ inStock: "desc" }, { name: "asc" }],
    take: 6,
    select: {
      id: true,
      name: true,
      nameHy: true,
      nameRu: true,
      slug: true,
      priceAmd: true,
      imageUrl: true,
      animalType: true,
    },
  });

  const locale = await getLocale();
  return NextResponse.json({
    ok: true,
    products: products.map((product) => {
      const { id, name, slug, priceAmd, imageUrl, animalType } = localizeProduct(product, locale);
      return { id, name, slug, priceAmd, imageUrl, animalType };
    }),
  });
}
