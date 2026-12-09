-- Stripe is replaced by Armenian payment methods (bank card via ArCa, Idram wallet).

-- CreateEnum
CREATE TYPE "PaymentMethod" AS ENUM ('CARD', 'IDRAM');

-- Payments created with Stripe can't be continued; drop the unpaid ones together with their
-- orders. Paid orders keep their payment row, recorded as card payments.
DELETE FROM "Order" WHERE "status" = 'PENDING_PAYMENT';

-- AlterTable
ALTER TABLE "Payment" ADD COLUMN "method" "PaymentMethod" NOT NULL DEFAULT 'CARD',
ADD COLUMN "providerOrderId" TEXT,
ADD COLUMN "providerTransactionId" TEXT,
ADD COLUMN "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;
UPDATE "Payment" SET "providerTransactionId" = "stripePaymentIntentId";
ALTER TABLE "Payment" DROP COLUMN "stripeCheckoutSessionId",
DROP COLUMN "stripePaymentIntentId";
ALTER TABLE "Payment" ALTER COLUMN "method" DROP DEFAULT;

-- CreateIndex
CREATE UNIQUE INDEX "Payment_providerOrderId_key" ON "Payment"("providerOrderId");
