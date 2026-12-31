-- CreateEnum
CREATE TYPE "userRole" AS ENUM ('ADMIN', 'CASHIER');

-- CreateEnum
CREATE TYPE "orderType" AS ENUM ('DINE_IN', 'TAKE_AWAY');

-- CreateEnum
CREATE TYPE "statusOrder" AS ENUM ('PENDING', 'COMPLETED', 'CANCELED');

-- CreateEnum
CREATE TYPE "tableStatus" AS ENUM ('AVAILABLE', 'OCCUPIED');

-- CreateEnum
CREATE TYPE "payStatus" AS ENUM ('PAID', 'UNPAID');

-- CreateEnum
CREATE TYPE "payMethod" AS ENUM ('CASH', 'CARD', 'QRIS', 'OTHER');

-- CreateTable
CREATE TABLE "Users" (
    "id" SERIAL NOT NULL,
    "username" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "role" "userRole" NOT NULL,
    "create" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Table" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "capacity" INTEGER NOT NULL,
    "status" "tableStatus" NOT NULL DEFAULT 'AVAILABLE',
    "create" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Table_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Menus" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "image" TEXT NOT NULL,
    "price" INTEGER NOT NULL,
    "availability" BOOLEAN NOT NULL DEFAULT true,
    "create" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Menus_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "NewOrder" (
    "id" SERIAL NOT NULL,
    "tableId" INTEGER,
    "userId" INTEGER NOT NULL,
    "customer" TEXT NOT NULL,
    "orderType" "orderType" NOT NULL DEFAULT 'DINE_IN',
    "notes" TEXT,
    "subtotal" INTEGER NOT NULL DEFAULT 0,
    "total" INTEGER NOT NULL DEFAULT 0,
    "create" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "status" "statusOrder" NOT NULL DEFAULT 'PENDING',

    CONSTRAINT "NewOrder_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "addMenuItems" (
    "id" SERIAL NOT NULL,
    "menuId" INTEGER NOT NULL,
    "quantity" INTEGER NOT NULL DEFAULT 1,
    "subtotal" INTEGER NOT NULL,
    "newOrderId" INTEGER NOT NULL,

    CONSTRAINT "addMenuItems_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Payment" (
    "id" SERIAL NOT NULL,
    "amount" INTEGER NOT NULL,
    "payStatus" "payStatus" NOT NULL,
    "payMethod" "payMethod" NOT NULL,
    "dateAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "change" INTEGER NOT NULL DEFAULT 0,
    "newOrderId" INTEGER NOT NULL,

    CONSTRAINT "Payment_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Users_username_key" ON "Users"("username");

-- CreateIndex
CREATE UNIQUE INDEX "Table_name_key" ON "Table"("name");

-- CreateIndex
CREATE UNIQUE INDEX "Payment_newOrderId_key" ON "Payment"("newOrderId");

-- AddForeignKey
ALTER TABLE "NewOrder" ADD CONSTRAINT "NewOrder_tableId_fkey" FOREIGN KEY ("tableId") REFERENCES "Table"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "NewOrder" ADD CONSTRAINT "NewOrder_userId_fkey" FOREIGN KEY ("userId") REFERENCES "Users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "addMenuItems" ADD CONSTRAINT "addMenuItems_newOrderId_fkey" FOREIGN KEY ("newOrderId") REFERENCES "NewOrder"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "addMenuItems" ADD CONSTRAINT "addMenuItems_menuId_fkey" FOREIGN KEY ("menuId") REFERENCES "Menus"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Payment" ADD CONSTRAINT "Payment_newOrderId_fkey" FOREIGN KEY ("newOrderId") REFERENCES "NewOrder"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
