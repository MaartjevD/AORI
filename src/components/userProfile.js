export const profileStorageKey = 'aori-user-profile'

export function saveUserProfile(profile) {
  localStorage.setItem(profileStorageKey, JSON.stringify(profile))
}

export function loadUserProfile() {
  try {
    const stored = localStorage.getItem(profileStorageKey)
    return stored ? JSON.parse(stored) : null
  } catch {
    localStorage.removeItem(profileStorageKey)
    return null
  }
}
