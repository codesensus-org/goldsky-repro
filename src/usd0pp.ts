import { Address, BigInt } from "@graphprotocol/graph-ts";
import { Transfer as TransferEvent } from "../generated/USD0++/Usd0PP";
import { Balance } from "../generated/schema";

function incrementBalance(user: Address, value: BigInt): void {
  if (user.equals(Address.zero()) || value.isZero()) return;

  let entity = Balance.load(user);
  if (entity == null) {
    entity = new Balance(user);
    entity.balance = BigInt.zero();
  }

  entity.balance = entity.balance.plus(value);

  if (entity.balance.lt(BigInt.zero())) {
    throw new Error(
      `Balance for ${user.toHexString()} is negative (${entity.balance.toString()})`,
    );
  }

  entity.save();
}

export function handleTransfer(event: TransferEvent): void {
  incrementBalance(event.params.to, event.params.value);
  incrementBalance(event.params.from, event.params.value.neg());
}
