const db = require("../config/db");

exports.createCoupon = async (data) => {
  // Create a new coupon with validity and discount rules
  return db.query(
    `
    INSERT INTO coupons
      (coupon_code, discount_type, discount_value, max_discount_amount,
       valid_from, valid_till, status)
    VALUES ($1,$2,$3,$4,$5,$6,$7)
    RETURNING *;
    `,
    [
      data.couponCode,
      data.discountType,
      data.discountValue,
      data.maxDiscountAmount,
      data.validFrom,
      data.validTill,
      data.status || "ACTIVE",
    ]
  );
};

exports.getValidCoupon = async (code) => {
  // Fetch active and currently valid coupon by code
  return db.query(
    `
    SELECT * FROM coupons
    WHERE coupon_code = $1
      AND status = 'ACTIVE'
      AND CURRENT_DATE BETWEEN valid_from AND valid_till
    `,
    [code]
  );
};
