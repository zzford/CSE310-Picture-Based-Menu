import { useState } from "react";
import type { Order } from "../../../shared/types";

// TODO: lift into context so all screens share one order
export function useOrder() {
  const [order, setOrder] = useState<Order>({ lines: [] });
  return { order, setOrder };
}
