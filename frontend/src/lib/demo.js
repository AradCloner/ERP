/** True when the app is built or served with `--mode hr`: only the personnel and payroll section is reachable. */
export const HR_ONLY = import.meta.env.VITE_HR_ONLY === 'true'

/** Settings tabs the personnel section depends on. */
export const HR_SETTINGS_TABS = ['shifts', 'holidays', 'branches', 'company', 'import']
