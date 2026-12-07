-- CreateIndex
CREATE INDEX `Order_userId_createdAt_idx` ON `Order`(`userId`, `createdAt`);

-- CreateIndex
CREATE INDEX `Order_status_createdAt_idx` ON `Order`(`status`, `createdAt`);

-- CreateIndex
CREATE INDEX `product_isArchived_createdAt_idx` ON `product`(`isArchived`, `createdAt`);

-- CreateIndex
CREATE INDEX `product_category_gender_idx` ON `product`(`category`, `gender`);

-- CreateIndex
CREATE INDEX `returnRequest_userId_requestStatus_idx` ON `returnRequest`(`userId`, `requestStatus`);

-- CreateIndex
CREATE INDEX `review_isShowed_createdAt_idx` ON `review`(`isShowed`, `createdAt`);

-- RenameIndex
ALTER TABLE `account` RENAME INDEX `Account_userId_fkey` TO `Account_userId_idx`;

-- RenameIndex
ALTER TABLE `cart` RENAME INDEX `cart_productId_fkey` TO `cart_productId_idx`;

-- RenameIndex
ALTER TABLE `cart` RENAME INDEX `cart_productStockId_fkey` TO `cart_productStockId_idx`;

-- RenameIndex
ALTER TABLE `coupon` RENAME INDEX `coupon_userId_fkey` TO `coupon_userId_idx`;

-- RenameIndex
ALTER TABLE `favorite` RENAME INDEX `favorite_productId_fkey` TO `favorite_productId_idx`;

-- RenameIndex
ALTER TABLE `orderitem` RENAME INDEX `OrderItem_orderId_fkey` TO `OrderItem_orderId_idx`;

-- RenameIndex
ALTER TABLE `orderitem` RENAME INDEX `OrderItem_productId_fkey` TO `OrderItem_productId_idx`;

-- RenameIndex
ALTER TABLE `orderitem` RENAME INDEX `OrderItem_productStockId_fkey` TO `OrderItem_productStockId_idx`;

-- RenameIndex
ALTER TABLE `product` RENAME INDEX `product_discountProcessId_fkey` TO `product_discountProcessId_idx`;

-- RenameIndex
ALTER TABLE `returnrequest` RENAME INDEX `returnRequest_orderId_fkey` TO `returnRequest_orderId_idx`;

-- RenameIndex
ALTER TABLE `session` RENAME INDEX `Session_userId_fkey` TO `Session_userId_idx`;

-- RenameIndex
ALTER TABLE `user` RENAME INDEX `User_activeCouponId_fkey` TO `User_activeCouponId_idx`;
