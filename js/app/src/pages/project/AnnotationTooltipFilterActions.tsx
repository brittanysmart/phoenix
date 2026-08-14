import { css } from "@emotion/react";

import { Flex, Icon, Icons, Token } from "@phoenix/components";

import { getAnnotationTooltipFilters } from "./annotationFilterUtils";
import { useSpanFilterActions } from "./SpanFiltersContext";

type AnnotationTooltipFilterActionsProps = {
  accessor?: "annotations" | "trace_annotations";
  className?: string;
  annotation: {
    name: string;
    label?: string | null;
    score?: number | null;
  };
  onAppendFilterCondition: (condition: string) => void;
};

export function AnnotationTooltipFilterActions(
  props: AnnotationTooltipFilterActionsProps
) {
  const { accessor, annotation, className, onAppendFilterCondition } = props;
  const filters = getAnnotationTooltipFilters({ ...annotation, accessor });

  if (filters.length === 0) {
    return null;
  }

  return (
    <Flex
      className={className}
      direction="row"
      alignItems="center"
      gap="size-100"
    >
      <Icon aria-hidden svg={<Icons.ListFilter />} />
      <ul
        aria-label="Annotation filters"
        css={css`
          display: flex;
          min-width: 0;
          flex-direction: row;
          flex-wrap: wrap;
          gap: var(--global-dimension-size-100);
          list-style: none;
          margin: 0;
          padding: 0;
        `}
      >
        {filters.map((filter) => (
          <li key={filter.filterName}>
            <Token
              onPress={() => {
                onAppendFilterCondition(filter.filterCondition);
              }}
            >
              {filter.filterName}
            </Token>
          </li>
        ))}
      </ul>
    </Flex>
  );
}

export function SpanAnnotationTooltipFilterActions(
  props: Omit<AnnotationTooltipFilterActionsProps, "onAppendFilterCondition">
) {
  const { appendFilterCondition } = useSpanFilterActions();
  return (
    <AnnotationTooltipFilterActions
      {...props}
      onAppendFilterCondition={appendFilterCondition}
    />
  );
}

export function TraceAnnotationTooltipFilterActions(
  props: Omit<
    AnnotationTooltipFilterActionsProps,
    "accessor" | "onAppendFilterCondition"
  >
) {
  const { appendFilterCondition } = useSpanFilterActions();
  return (
    <AnnotationTooltipFilterActions
      {...props}
      accessor="trace_annotations"
      onAppendFilterCondition={appendFilterCondition}
    />
  );
}
