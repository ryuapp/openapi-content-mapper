interface SnapshotVariant {
  suffix?: string;
  options?: { experimentalInlineCommonTypes: boolean };
}

export const snapshotVariants: Partial<Record<string, SnapshotVariant[]>> = {
  "github/openapi.yaml": [{}, { suffix: ".inline", options: { experimentalInlineCommonTypes: true } }],
};
