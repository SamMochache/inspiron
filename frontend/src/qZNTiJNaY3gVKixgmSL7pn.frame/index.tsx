import React from 'react'
import { PrivacyPage } from '../pages/ContentPages'
import type { Navigate } from '../shared/site'

export default function PrivacyPolicy(props: { onNavigate?: Navigate }) {
  return <PrivacyPage {...props} />
}
