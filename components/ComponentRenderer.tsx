import { Business } from "@/types/business";
import { PageComponent } from "@/types/layout";
import { Block } from "./Blocks";

export function ComponentRenderer({
  business,
  layout,
}: {
  business: Business;
  layout: PageComponent[];
}) {
  return (
    <>
      {layout.map((component) => (
        <Block
          key={component.id}
          component={component}
          theme={business.theme}
        />
      ))}
    </>
  );
}
