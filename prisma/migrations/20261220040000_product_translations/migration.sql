-- Armenian and Russian product names and descriptions
ALTER TABLE "Product" ADD COLUMN "nameHy" TEXT;
ALTER TABLE "Product" ADD COLUMN "nameRu" TEXT;
ALTER TABLE "Product" ADD COLUMN "descriptionHy" TEXT;
ALTER TABLE "Product" ADD COLUMN "descriptionRu" TEXT;
