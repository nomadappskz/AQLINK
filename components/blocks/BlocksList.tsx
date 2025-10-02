"use client";

import React from "react";
import type { Block } from "@/data/types";
// Импортируем компоненты блоков, чтобы переключаться между ними по `kind`.
import TextBlock from "./TextBlock";
import ButtonLinkBlock from "./ButtonLinkBlock";
import PortfolioBlock from "./PortfolioBlock";
import ProductsBlock from "./ProductsBlock";
import ServicesBlock from "./ServicesBlock";
import BookingBlock from "./BookingBlock";

export default function BlocksList({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.kind) {
          case "text":
            return <TextBlock key={i} content={b.text} />;
          case "button":
            return <ButtonLinkBlock key={i} label={b.title} href={b.url} />;
          case "portfolio":
            return <PortfolioBlock key={i} items={b.items} />;
          case "products":
            // Передаём все props блока: items, subscriptionPriceKzt, durations, приватность и т.д.
            return <ProductsBlock key={i} {...b} />;
          case "services":
            return <ServicesBlock key={i} items={b.items} />;
          case "booking":
            return <BookingBlock key={i} {...b} />;
          default:
            return (
              <pre key={i} className="text-xs opacity-60 overflow-x-auto">
                {JSON.stringify(b, null, 2)}
              </pre>
            );
        }
      })}
    </>
  );
}