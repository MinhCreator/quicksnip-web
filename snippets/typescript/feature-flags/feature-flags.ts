type FeatureFlag = {
  [K in string]: boolean | number | string;
};

const featureFlags = {
  newDashboard: true,
  darkMode: false,
  maxUploadSizeMB: 100,
  apiVersion: "v2",
} as const satisfies FeatureFlag;

type FeatureFlags = typeof featureFlags;

class FeatureFlagService {
  private flags: Map<string, boolean | number | string>;

  constructor(flags: Record<string, boolean | number | string>) {
    this.flags = new Map(Object.entries(flags));
  }

  isEnabled(flag: keyof FeatureFlags): boolean {
    return this.flags.get(flag) === true;
  }

  getValue<T extends boolean | number | string>(flag: keyof FeatureFlags): T {
    return this.flags.get(flag) as T;
  }

  updateFlag(flag: keyof FeatureFlags, value: boolean | number | string): void {
    this.flags.set(flag, value);
  }

  loadFrom(overrides: Partial<FeatureFlags>): void {
    Object.entries(overrides).forEach(([k, v]) => this.flags.set(k, v));
  }
}

const features = new FeatureFlagService(featureFlags);
if (features.isEnabled("newDashboard")) {
  renderNewDashboard();
}
