import assert from "node:assert/strict";
import test from "node:test";
import { assertCustomerMayUpdateRentalStatus } from "./rentalStatusAuthorization";

test("customer can return their own rental", () => {
  assert.doesNotThrow(() =>
    assertCustomerMayUpdateRentalStatus("customer-1", "customer-1", "RETURNED"),
  );
});

test("customer can cancel their own rental", () => {
  assert.doesNotThrow(() =>
    assertCustomerMayUpdateRentalStatus("customer-1", "customer-1", "CANCELLED"),
  );
});

test("customer cannot update another customer's rental", () => {
  assert.throws(
    () =>
      assertCustomerMayUpdateRentalStatus(
        "customer-1",
        "customer-2",
        "RETURNED",
      ),
    /own rental orders/,
  );
});

test("customer cannot set a provider-only status", () => {
  assert.throws(
    () =>
      assertCustomerMayUpdateRentalStatus("customer-1", "customer-1", "PAID"),
    /only cancel or return/,
  );
});
