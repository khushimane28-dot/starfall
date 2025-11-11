"use client"

export interface AppSettings {
  soundEnabled: boolean
  bgMusicEnabled: boolean
  hideGrades: boolean
}

const SETTINGS_KEY = "starfall_settings"
const DEFAULT_SETTINGS: AppSettings = {
  soundEnabled: true,
  bgMusicEnabled: false,
  hideGrades: false,
}

export const getSettings = (): AppSettings => {
  if (typeof window === "undefined") return DEFAULT_SETTINGS

  try {
    const stored = localStorage.getItem(SETTINGS_KEY)
    return stored ? JSON.parse(stored) : DEFAULT_SETTINGS
  } catch {
    return DEFAULT_SETTINGS
  }
}

export const saveSettings = (settings: AppSettings) => {
  if (typeof window === "undefined") return

  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings))
  } catch (e) {
    console.error("Failed to save settings:", e)
  }
}

export const updateSetting = <K extends keyof AppSettings>(key: K, value: AppSettings[K]): AppSettings => {
  const settings = getSettings()
  const updated = { ...settings, [key]: value }
  saveSettings(updated)
  return updated
}
