import React from 'react'
import { AboutPage } from '../pages/ContentPages'
import type { Navigate } from '../shared/site'

export default function About(props: { onNavigate?: Navigate }) {
  return <AboutPage {...props} />
}
