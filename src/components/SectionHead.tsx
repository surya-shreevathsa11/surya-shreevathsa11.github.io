import type { ReactNode } from "react";
import InView from "./InView";
import { Lines } from "./ui";

/** Big section title that slides up line by line, with a short note on the right. */
export default function SectionHead({
  id,
  title,
  sup,
  right,
}: {
  id: string;
  title: string;
  sup?: string;
  right?: ReactNode;
}) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-6 md:mb-14">
      <InView as="h2" id={id} className="t-h2">
        <Lines
          lines={[
            <>
              {title}
              {sup && (
                <sup className="ml-1 align-super font-mono text-[0.26em] font-normal tracking-normal text-dim">
                  ({sup})
                </sup>
              )}
            </>,
          ]}
        />
      </InView>
      {right && (
        <InView className="max-w-[380px] text-left md:text-right">
          <div className="rv">{right}</div>
        </InView>
      )}
    </div>
  );
}
