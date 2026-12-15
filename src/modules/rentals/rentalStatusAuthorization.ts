export function assertCustomerMayUpdateRentalStatus(
  rentalCustomerId: string,
  userId: string,
  newStatus: string,
): void {
  if (rentalCustomerId !== userId) {
    throw new Error("Customers can only update their own rental orders.");
  }

  if (newStatus !== "CANCELLED" && newStatus !== "RETURNED") {
    throw new Error("Customers can only cancel or return their own rental orders.");
  }
}
